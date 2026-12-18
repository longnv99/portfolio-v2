$ErrorActionPreference = 'Stop'
$sources = @{
 fredoka = '@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2'
 jakarta = '@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2'
 mono = '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2'
}
foreach ($name in $sources.Keys) {
 $path = Join-Path node_modules $sources[$name]
 pyftsubset $path '--unicodes=U+0020-007E,U+00A0,U+00A9,U+00B7,U+2010-201F,U+2026,U+2190-2199' '--flavor=woff2' '--layout-features=kern,mark,mkmk' '--no-hinting' "--output-file=public/fonts/$name.woff2"
 if ($LASTEXITCODE -ne 0) { throw 'Font subset failed' }
}
