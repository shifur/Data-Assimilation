import sys
os_placeholder
import glob,fitz,os
from PIL import Image
os.makedirs('pages',exist_ok=True)
for f in sorted(glob.glob(os.path.join(sys.argv[1],'*.pdf'))):
 k=os.path.basename(f).split('_')[0].split('-')[0]
 d=fitz.open(f)
 for i,p in enumerate(d):
  z=1420/p.rect.width
  pix=p.get_pixmap(matrix=fitz.Matrix(z,z))
  Image.frombytes('RGB',(pix.width,pix.height),pix.samples).save(f'pages/{k}-{i+1}.webp',quality=83)
