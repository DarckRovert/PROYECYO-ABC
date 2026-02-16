Add-Type -AssemblyName System.Drawing

$inputPath = "g:\PROYECTO ABC\recursos\publicidad abc.png"
$outputPath = "g:\PROYECTO ABC\recursos\flyer_optimizado.jpg"
$maxWidth = 800

try {
    if (Test-Path $inputPath) {
        $image = [System.Drawing.Image]::FromFile($inputPath)
        
        if ($image.Width -gt $maxWidth) {
            $ratio = $maxWidth / $image.Width
            $newHeight = [int]($image.Height * $ratio)
        } else {
            $maxWidth = $image.Width
            $newHeight = $image.Height
        }
        
        $bitmap = new-object System.Drawing.Bitmap $maxWidth, $newHeight
        $graph = [System.Drawing.Graphics]::FromImage($bitmap)
        $graph.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graph.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $graph.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $graph.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

        $graph.DrawImage($image, 0, 0, $maxWidth, $newHeight)
        
        $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
        $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
        # Quality 75
        $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 75)
        
        $bitmap.Save($outputPath, $codec, $encoderParams)
        
        $image.Dispose()
        $bitmap.Dispose()
        $graph.Dispose()
        
        Write-Host "Success: Image optimized to $outputPath"
    } else {
        Write-Host "Error: File not found at $inputPath"
    }
} catch {
    Write-Host "Error optimizing image: $_"
}
