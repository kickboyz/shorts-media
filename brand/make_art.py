# Draws the cover picture of a long video: brand/covers/<id>/ -> brand/covers/<id>.jpg (1280 x 720).
# To draw a new one, add its folder first, then change COVER here: saving this file starts the job.
import os,subprocess,sys
COVER='plane10'
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(ROOT)
d='brand/covers/'+COVER;out=d+'.jpg'
subprocess.run([sys.executable,'make.py','stills',d,'1'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',d+'/stills/001.00.jpg','-vf','scale=1280:720:flags=lanczos','-q:v','2',out],check=True)
subprocess.run(['git','add','-f',out],check=True)  # -f because .gitignore skips .jpg
print('cover ready',os.path.getsize(out))
