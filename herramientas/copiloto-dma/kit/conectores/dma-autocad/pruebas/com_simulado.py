"""AutoCAD simulado para las pruebas automáticas (sin Windows).

Imita el modelo de objetos ActiveX de AutoCAD con los mismos nombres de
propiedades y métodos que usa el conector: Application.Documents,
Document.Layers/ModelSpace/Layouts/SaveAs, entidades con ObjectName, Layer,
Length, etc. Las colecciones se recorren con Count/Item, igual que en COM.

Lo que esto NO prueba: que AutoCAD real acepte exactamente estas llamadas
(VARIANT de puntos, AddTable, SetCellTextHeight, SaveAs...). Eso solo se
prueba en el PC de Gabriel.
"""

from __future__ import annotations

import math
from pathlib import Path


class ErrorCOM(Exception):
    """Imita pywintypes.com_error: args[0] es el HRESULT."""


class Coleccion:
    def __init__(self, items=None):
        self._items = list(items or [])

    @property
    def Count(self):
        return len(self._items)

    def Item(self, i):
        if isinstance(i, str):
            for x in self._items:
                if x.Name.lower() == i.lower():
                    return x
            raise ErrorCOM(-2145386476, "Key not found")
        return self._items[i]

    def _agregar(self, x):
        self._items.append(x)
        return x


class Entidad:
    def __init__(self, ObjectName, Layer="0", **props):
        self.ObjectName = ObjectName
        self.Layer = Layer
        for k, v in props.items():
            setattr(self, k, v)


def _largo(coords, cerrada):
    pts = [(coords[i], coords[i + 1]) for i in range(0, len(coords), 2)]
    if cerrada:
        pts.append(pts[0])
    return sum(math.dist(pts[i], pts[i + 1]) for i in range(len(pts) - 1))


class Polilinea(Entidad):
    def __init__(self, coords, Layer="0", Closed=False):
        super().__init__("AcDbPolyline", Layer)
        self.Coordinates = tuple(coords)
        self.Closed = Closed

    @property
    def Length(self):
        return _largo(self.Coordinates, self.Closed)


class Atributo:
    def __init__(self, TagString, TextString):
        self.TagString = TagString
        self.TextString = TextString


class Tabla(Entidad):
    def __init__(self, punto, filas, columnas, alto, ancho):
        super().__init__("AcDbTable", "0", InsertionPoint=punto, Rows=filas, Columns=columnas)
        self.celdas = {}
        self.anchos = {}
        self.alturas = {}

    def SetText(self, r, c, texto):
        if r >= self.Rows or c >= self.Columns:
            raise ErrorCOM(-2147024809, "índice fuera de la tabla")
        self.celdas[(r, c)] = texto

    def SetCellTextHeight(self, r, c, h):
        self.alturas[(r, c)] = h

    def SetColumnWidth(self, c, w):
        self.anchos[c] = w


class Bloque(Coleccion):
    """ModelSpace o el bloque de una presentación."""

    def AddLine(self, p1, p2):
        return self._agregar(Entidad("AcDbLine", StartPoint=p1, EndPoint=p2, Length=math.dist(p1[:2], p2[:2])))

    def AddCircle(self, c, r):
        return self._agregar(Entidad("AcDbCircle", Center=c, Radius=r))

    def AddText(self, texto, punto, altura):
        return self._agregar(Entidad("AcDbText", TextString=texto, InsertionPoint=punto, Height=altura, Alignment=0))

    def AddLightWeightPolyline(self, coords):
        return self._agregar(Polilinea(coords))

    def AddTable(self, punto, filas, columnas, alto, ancho):
        return self._agregar(Tabla(punto, filas, columnas, alto, ancho))


class Capa:
    def __init__(self, Name, Color=7):
        self.Name = Name
        self.Color = Color
        self.LayerOn = True
        self.Freeze = False
        self.Lock = False


class Capas(Coleccion):
    def Add(self, nombre):
        return self._agregar(Capa(nombre))


class Presentacion:
    def __init__(self, Name, ModelType=False, Block=None):
        self.Name = Name
        self.ModelType = ModelType
        self.Block = Block if Block is not None else Bloque()


class Documento:
    def __init__(self, ruta: Path | str, capas=("0",), ReadOnly=False):
        self.FullName = str(ruta) if ruta else ""
        self.Name = Path(ruta).name if ruta else "Drawing1.dwg"
        self.ReadOnly = ReadOnly
        self.Saved = True
        self.Layers = Capas([Capa(c) for c in capas])
        self.ModelSpace = Bloque()
        self.Layouts = Coleccion([Presentacion("Model", True, self.ModelSpace)])
        self.llamadas = []

    def SaveAs(self, ruta):
        self.llamadas.append(("SaveAs", ruta))
        destino = Path(ruta)
        destino.write_bytes(b"DWG simulado de " + self.Name.encode())
        self.FullName = str(destino)
        self.Name = destino.name
        self.Saved = True

    def Save(self):  # El conector NUNCA debe llamar a esto.
        self.llamadas.append(("Save",))
        Path(self.FullName).write_bytes(b"SOBRESCRITO")

    def StartUndoMark(self):
        self.llamadas.append(("StartUndoMark",))

    def EndUndoMark(self):
        self.llamadas.append(("EndUndoMark",))


class Aplicacion:
    Name = "AutoCAD"
    Version = "25.0s (simulado)"

    def __init__(self, documentos=()):
        self.Documents = Coleccion(documentos)
        self._activo = documentos[0] if documentos else None

    @property
    def ActiveDocument(self):
        if self._activo is None:
            raise ErrorCOM(-2147467259, "No document")
        return self._activo

    def activar(self, doc):
        self._activo = doc


def punto(x, y, z=0.0):
    return (float(x), float(y), float(z))


def arreglo(valores):
    return tuple(float(v) for v in valores)


# ------------------------------------------------------- DXF como AutoCAD


def documento_desde_dxf(ruta_dxf: Path, ruta_dwg: Path) -> Documento:
    """Carga un DXF con ezdxf y lo expone como si fuera un Document de
    AutoCAD abierto desde `ruta_dwg`. Sirve para comprobar la respuesta de
    los archivos de prueba con la misma lógica que correrá en Windows."""
    import ezdxf

    dxf = ezdxf.readfile(ruta_dxf)
    doc = Documento(ruta_dwg, capas=[l.dxf.name for l in dxf.layers])
    for capa in doc.Layers._items:
        capa.Color = dxf.layers.get(capa.Name).dxf.color

    def convertir(e):
        t, capa = e.dxftype(), e.dxf.layer
        if t == "LINE":
            p1, p2 = tuple(e.dxf.start), tuple(e.dxf.end)
            return Entidad("AcDbLine", capa, StartPoint=p1, EndPoint=p2, Length=math.dist(p1, p2))
        if t == "LWPOLYLINE":
            coords = [c for x, y in e.get_points("xy") for c in (x, y)]
            return Polilinea(coords, capa, bool(e.closed))
        if t == "CIRCLE":
            return Entidad("AcDbCircle", capa, Center=tuple(e.dxf.center), Radius=e.dxf.radius)
        if t == "TEXT":
            return Entidad("AcDbText", capa, TextString=e.dxf.text)
        if t == "MTEXT":
            return Entidad("AcDbMText", capa, TextString=e.text)
        if t == "INSERT":
            atributos = [Atributo(a.dxf.tag, a.dxf.text) for a in e.attribs]
            ent = Entidad("AcDbBlockReference", capa, Name=e.dxf.name, EffectiveName=e.dxf.name,
                          HasAttributes=bool(atributos))
            ent.GetAttributes = lambda atributos=atributos: tuple(atributos)
            return ent
        if t == "VIEWPORT":
            vh = e.dxf.view_height
            return Entidad("AcDbViewport", capa, CustomScale=(e.dxf.height / vh) if vh else 1.0)
        return Entidad(f"AcDb{t.title()}", capa)

    for e in dxf.modelspace():
        doc.ModelSpace._agregar(convertir(e))
    for layout in dxf.layouts:
        if layout.name == "Model":
            continue
        pres = Presentacion(layout.name)
        for e in layout:
            pres.Block._agregar(convertir(e))
        doc.Layouts._agregar(pres)
    return doc
