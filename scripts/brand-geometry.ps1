Add-Type -AssemblyName PresentationCore, WindowsBase
$culture = [System.Globalization.CultureInfo]::InvariantCulture

function Get-LetterGeometry($text, $family, $size) {
  $formatted = [System.Windows.Media.FormattedText]::new(
    $text, $culture, [System.Windows.FlowDirection]::LeftToRight,
    [System.Windows.Media.Typeface]::new($family), $size,
    [System.Windows.Media.Brushes]::Black, 1.0
  )
  $geometry = $formatted.BuildGeometry([System.Windows.Point]::new(0, 0))
  @{
    Path = ([System.Windows.Media.PathGeometry]::CreateFromGeometry($geometry).ToString($culture) -replace '^F[01]', '')
    Bounds = $geometry.Bounds
  }
}

function Format-Coordinate($value) {
  $value.ToString('0.###', $culture)
}

$name = ''
$centers = @(146, 204, 262, 325, 380, 444)
$index = 0
foreach ($letter in 'SPACIQ'.ToCharArray()) {
  $glyph = Get-LetterGeometry ([string]$letter) 'Segoe UI Light' 52
  $x = $centers[$index] - $glyph.Bounds.X - $glyph.Bounds.Width / 2
  $y = 34 - $glyph.Bounds.Y
  $name += '<path transform="translate(' + (Format-Coordinate $x) + ' ' + (Format-Coordinate $y) + ')" d="' + $glyph.Path + '"/>'
  $index++
}

$descriptor = ''
$index = 0
foreach ($letter in 'INTERIORS'.ToCharArray()) {
  $glyph = Get-LetterGeometry ([string]$letter) 'Arial' 19
  $x = 176 + 30 * $index - $glyph.Bounds.X - $glyph.Bounds.Width / 2
  $y = 100 - $glyph.Bounds.Y
  $descriptor += '<path transform="translate(' + (Format-Coordinate $x) + ' ' + (Format-Coordinate $y) + ')" d="' + $glyph.Path + '"/>'
  $index++
}

$symbol = '<path d="M22 26h8l35 91h-7z"/><path d="M44 26h49L65 117" fill="none" stroke="#1b1b19" stroke-width="1.5" stroke-linejoin="round"/>'
$content = '<g fill="#1b1b19" fill-rule="nonzero">' + $symbol + $name + $descriptor + '<path d="M237 127h120" fill="none" stroke="#1b1b19" stroke-width="1"/></g>'
$svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 160" role="img" aria-label="Spaciq Interiors"><title>Spaciq Interiors</title>' + $content + '</svg>'
Set-Content public/spaciq-logo.svg $svg -Encoding utf8
$preview = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="Spaciq Interiors logo preview"><rect width="640" height="280" fill="#f5f3ee"/><g transform="translate(60 60)">' + $content + '</g></svg>'
Set-Content public/spaciq-logo-preview.svg $preview -Encoding utf8
