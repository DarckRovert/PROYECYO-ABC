Add-Type -AssemblyName System.Drawing

function Optimize-Image {
    param (
        [string]$InputFile,
        [string]$OutputFile,
        [int]$MaxWidth,
        [int]$Quality = 85
    )

    if (!(Test-Path $InputFile)) {
        Write-Host "File not found: $InputFile" -ForegroundColor Red
        return
    }

    Write-Host "Optimizing $InputFile..." -ForegroundColor Cyan

    $image = [System.Drawing.Image]::FromFile($InputFile)
    
    # Calculate new dimensions
    $newWidth = $image.Width
    $newHeight = $image.Height

    if ($image.Width -gt $MaxWidth) {
        $newWidth = $MaxWidth
        $newHeight = ($image.Height / $image.Width) * $MaxWidth
    }

    $newImage = new-object System.Drawing.Bitmap $newWidth, $newHeight
    $graph = [System.Drawing.Graphics]::FromImage($newImage)
    $graph.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graph.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graph.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    
    $graph.DrawImage($image, 0, 0, $newWidth, $newHeight)

    # Save
    $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $Quality)

    if ($OutputFile.EndsWith(".png")) {
        # meaningful compression for PNG is harder with .NET built-in, just resizing
        $newImage.Save($OutputFile, [System.Drawing.Imaging.ImageFormat]::Png)
    }
    else {
        $newImage.Save($OutputFile, $codec, $encoderParams)
    }

    $image.Dispose()
    $newImage.Dispose()
    $graph.Dispose()
    
    Write-Host "Saved to $OutputFile" -ForegroundColor Green
}

# Optimize Logo (Keep PNG transparency)
Optimize-Image -InputFile "g:\PROYECTO ABC\recursos\logo de la academia sin fondo.png" -OutputFile "g:\PROYECTO ABC\recursos\logo_opt.png" -MaxWidth 300

# Optimize Mascot (Keep PNG transparency)
Optimize-Image -InputFile "g:\PROYECTO ABC\recursos\willy4.png" -OutputFile "g:\PROYECTO ABC\recursos\willy_opt.png" -MaxWidth 600

# Optimize Gallery Images (Convert to JPG for size)
Optimize-Image -InputFile "g:\PROYECTO ABC\recursos\0.png" -OutputFile "g:\PROYECTO ABC\recursos\profesores_opt.jpg" -MaxWidth 1000
Optimize-Image -InputFile "g:\PROYECTO ABC\recursos\1.png" -OutputFile "g:\PROYECTO ABC\recursos\aula_opt.jpg" -MaxWidth 1000
