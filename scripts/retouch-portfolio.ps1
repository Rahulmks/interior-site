param([string]$Source = 'C:/SAM/Spaciq/To upload/Final', [string]$Destination = 'public/portfolio')

Add-Type -AssemblyName System.Drawing
$sourceCode = @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;
using System.Runtime.InteropServices;

public static class PortfolioRetouch {
  static byte Clamp(double value) { return (byte)Math.Max(0, Math.Min(255, Math.Round(value))); }
  public static void Save(string input, string output, double red, double green, double blue, double exposure, double saturation, double crop) {
    using (var original = new Bitmap(input)) {
      int w = original.Width, h = (int)(original.Height * (1 - crop));
      using (var image = new Bitmap(w, h, PixelFormat.Format24bppRgb)) {
        using (var graphics = Graphics.FromImage(image)) {
          graphics.InterpolationMode = InterpolationMode.HighQualityBicubic;
          graphics.DrawImage(original, new Rectangle(0,0,w,h), new Rectangle(0,0,w,h), GraphicsUnit.Pixel);
        }
        var rect = new Rectangle(0,0,w,h);
        var data = image.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format24bppRgb);
        int stride = data.Stride;
        byte[] pixels = new byte[stride*h];
        Marshal.Copy(data.Scan0, pixels, 0, pixels.Length);
        for (int y=0;y<h;y++) for (int x=0;x<w;x++) {
          int i=y*stride+x*3;
          double b=pixels[i]*blue, g=pixels[i+1]*green, r=pixels[i+2]*red;
          double l=0.2126*r+0.7152*g+0.0722*b;
          // Gentle shadow lift and highlight compression retain surface detail.
          double tone=exposure*255*Math.Sin(Math.PI*Math.Min(255,l)/255.0);
          pixels[i]=Clamp(l+(b-l)*saturation+tone);
          pixels[i+1]=Clamp(l+(g-l)*saturation+tone);
          pixels[i+2]=Clamp(l+(r-l)*saturation+tone);
        }
        byte[] softened=(byte[])pixels.Clone();
        for(int y=1;y<h-1;y++) for(int x=1;x<w-1;x++) for(int c=0;c<3;c++) {
          int i=y*stride+x*3+c;
          double average=(softened[i-3]+softened[i+3]+softened[i-stride]+softened[i+stride])/4.0;
          pixels[i]=Clamp(softened[i]+0.22*(softened[i]-average));
        }
        Marshal.Copy(pixels,0,data.Scan0,pixels.Length);
        image.UnlockBits(data);
        var encoder=Array.Find(ImageCodecInfo.GetImageEncoders(), e=>e.MimeType=="image/jpeg");
        using(var settings=new EncoderParameters(1)) {
          settings.Param[0]=new EncoderParameter(System.Drawing.Imaging.Encoder.Quality, 94L);
          image.Save(output,encoder,settings);
        }
      }
    }
  }
}
'@
Add-Type -TypeDefinition $sourceCode -ReferencedAssemblies System.Drawing -ErrorAction Stop
New-Item -ItemType Directory -Path $Destination -Force | Out-Null
[PortfolioRetouch]::Save((Join-Path $Source 'Bedroom 2 Wardrobe.png'), (Join-Path (Resolve-Path $Destination) 'bedroom-wardrobe.jpg'), 1.00, 1.00, 1.01, 0.005, 0.96, 0)
[PortfolioRetouch]::Save((Join-Path $Source 'Gemini_Generated_Image_lhj6w3lhj6w3lhj6.png'), (Join-Path (Resolve-Path $Destination) 'display-shelving.jpg'), 1.01, 1.00, 0.99, 0.025, 1.04, 0.08)
[PortfolioRetouch]::Save((Join-Path $Source 'Gemini_Generated_Image_p9li05p9li05p9li.png'), (Join-Path (Resolve-Path $Destination) 'media-wall.jpg'), 0.97, 1.00, 1.045, 0.012, 0.97, 0.08)
