"""El resto del kit: permisos, skills, fijación de versiones, scripts de
Windows (lo que se puede revisar sin ejecutarlos)."""

from __future__ import annotations

import json
import re
import unittest

from base import KIT

from copiloto_autocad.nucleo import NOMBRES_HERRAMIENTAS

ESCRITURA = {"guardar_copia", "crear_capas", "dibujar", "crear_tabla"}


class Permisos(unittest.TestCase):
    def setUp(self):
        self.cfg = json.loads((KIT / ".claude" / "settings.json").read_text(encoding="utf-8"))
        self.p = self.cfg["permissions"]

    def test_escrituras_siempre_preguntan(self):  # Seguridad S2 (configuración)
        for n in ESCRITURA:
            regla = f"mcp__dma-autocad__{n}"
            self.assertIn(regla, self.p["ask"])
            self.assertNotIn(regla, self.p["allow"])
        self.assertFalse(any(r in ("mcp__dma-autocad", "mcp__dma-autocad__*") for r in self.p["allow"]))

    def test_lecturas_permitidas_son_herramientas_reales(self):
        for regla in self.p["allow"] + self.p["ask"]:
            nombre = regla.split("__")[-1]
            self.assertIn(nombre, NOMBRES_HERRAMIENTAS)
        self.assertEqual(len(self.p["allow"]) + len(self.p["ask"]), 12)

    def test_envio_de_codigo_y_archivos_cad_denegados(self):  # Seguridad S3 (configuración)
        self.assertIn("mcp__revit__revit_send_code_to_revit", self.p["deny"])
        for ext in ("dwg", "dxf", "rvt"):
            self.assertIn(f"Write(**/*.{ext})", self.p["deny"])
            self.assertIn(f"Edit(**/*.{ext})", self.p["deny"])
        self.assertEqual(self.p["disableBypassPermissionsMode"], "disable")

    def test_revit_nunca_se_permite_entero_en_el_repositorio(self):
        self.assertNotIn("mcp__revit", self.p["allow"])


class Skills(unittest.TestCase):
    ESPERADAS = {"dma-autocad-revision", "dma-autocad-estructural", "dma-revit-auditoria",
                 "dma-revit-documentacion", "instalar-copiloto"}

    def test_skills_con_frontmatter(self):
        carpetas = {p.parent.name: p for p in (KIT / ".claude" / "skills").glob("*/SKILL.md")}
        self.assertEqual(set(carpetas), self.ESPERADAS)
        for nombre, ruta in carpetas.items():
            texto = ruta.read_text(encoding="utf-8")
            m = re.match(r"---\nname: (.+)\ndescription: (.+?)\n---\n", texto, re.S)
            self.assertIsNotNone(m, nombre)
            self.assertEqual(m.group(1).strip(), nombre)
            self.assertLessEqual(len(m.group(2)), 1024, nombre)

    def test_frases_de_instalacion(self):
        texto = (KIT / ".claude" / "skills" / "instalar-copiloto" / "SKILL.md").read_text(encoding="utf-8")
        self.assertIn("Instala el Copiloto AutoCAD de Design Modeling Academy", texto)
        self.assertIn("Instala el Copiloto Revit de Design Modeling Academy", texto)

    def test_skills_no_mencionan_herramientas_inexistentes_de_autocad(self):
        for ruta in (KIT / ".claude" / "skills").glob("dma-autocad-*/SKILL.md"):
            texto = ruta.read_text(encoding="utf-8")
            for nombre in re.findall(r"`([a-z_]+)\(", texto):
                self.assertIn(nombre, NOMBRES_HERRAMIENTAS, f"{ruta.parent.name}: {nombre}")

    def test_la_estructural_se_niega_a_dimensionar(self):
        texto = (KIT / ".claude" / "skills" / "dma-autocad-estructural" / "SKILL.md").read_text(encoding="utf-8")
        self.assertIn("No dimensionas", texto)
        self.assertIn("No dimensionas", (KIT / "CLAUDE.md").read_text(encoding="utf-8"))


class VersionesFijadas(unittest.TestCase):
    def test_rvt_mcp_fijado_a_version_exacta_y_sin_codigo(self):
        v = json.loads((KIT / "revit" / "versiones.json").read_text(encoding="utf-8"))["rvt-mcp"]
        self.assertRegex(v["version"], r"^v\d+\.\d+\.\d+$")
        self.assertEqual(v["licencia"], "Apache-2.0")
        self.assertIn("--disable-send-code", v["argumentos_lectura"])
        self.assertIn("--read-only", v["argumentos_lectura"])
        self.assertIn("--disable-send-code", v["argumentos_escritura"])
        self.assertIn(v["version"], v["url_descarga"])

    def test_notice_anota_apache(self):
        texto = (KIT / "NOTICE").read_text(encoding="utf-8")
        self.assertIn("rvt-mcp", texto)
        self.assertIn("Apache License, Version 2.0", texto)

    def test_dependencias_windows_con_version_y_huella(self):
        texto = (KIT / "conectores" / "dma-autocad" / "requirements-windows.txt").read_text(encoding="utf-8")
        paquetes = re.findall(r"^([a-z0-9-]+)==([^ ]+) \\\n    --hash=sha256:[0-9a-f]{64}$", texto, re.M)
        nombres = {p for p, _ in paquetes}
        self.assertIn("mcp", nombres)
        self.assertIn("pywin32", nombres)
        lineas_paquete = [l for l in texto.splitlines() if l and not l.startswith(("#", " "))]
        self.assertEqual(len(lineas_paquete), len(paquetes))


class ScriptsWindows(unittest.TestCase):
    """No se pueden ejecutar aquí. Se revisa lo que rompe PowerShell 5.1."""

    def scripts(self):
        return sorted((KIT / "scripts").glob("*.ps1"))

    def test_utf8_con_bom(self):
        # PowerShell 5.1 lee un .ps1 sin BOM como ANSI y rompe las tildes.
        for ruta in self.scripts():
            self.assertTrue(ruta.read_bytes().startswith(b"\xef\xbb\xbf"), ruta.name)

    @staticmethod
    def codigo(ruta):
        """El script sin comentarios ni textos entre comillas."""
        texto = ruta.read_text(encoding="utf-8-sig")
        texto = re.sub(r"<#.*?#>", "", texto, flags=re.S)
        texto = re.sub(r"'[^'\n]*'|\"[^\"\n]*\"", "''", texto)
        return "\n".join(l.split("#")[0] for l in texto.splitlines())

    def test_sin_sintaxis_de_powershell_7(self):
        for ruta in self.scripts():
            codigo = self.codigo(ruta)
            for marca in ("??", "&&", "||", "?."):
                self.assertNotIn(marca, codigo, ruta.name)

    def test_llaves_y_parentesis_balanceados(self):
        for ruta in self.scripts():
            codigo = self.codigo(ruta)
            for a, b in ("{}", "()", "[]"):
                self.assertEqual(codigo.count(a), codigo.count(b), f"{ruta.name} {a}{b}")

    def test_diagnostico_solo_lee(self):
        ruta = KIT / "scripts" / "diagnostico.ps1"
        codigo = self.codigo(ruta)
        for prohibido in ("Set-ItemProperty", "Remove-Item", "Invoke-WebRequest", "Start-Process",
                          "New-ItemProperty", "winget", "Install-", "pip"):
            self.assertNotIn(prohibido, codigo)
        texto = ruta.read_text(encoding="utf-8-sig")
        self.assertNotIn("$env:USERNAME", texto)
        self.assertNotIn("$env:COMPUTERNAME", texto)

if __name__ == "__main__":
    unittest.main()
