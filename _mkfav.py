from PIL import Image, ImageDraw
S=32
im=Image.new("RGBA",(S,S),(0,0,0,0))
d=ImageDraw.Draw(im)
# 背景：深色圆角方块（游戏 UI 底色 #141118）
d.rectangle([0,0,S-1,S-1],fill=(20,17,24,255))
# 灯罩顶盖
d.rectangle([13,5,18,6],fill=(90,74,52,255))
# 灯笼主体（琥珀光）
d.rectangle([11,7,20,23],fill=(255,200,86,255))
d.rectangle([10,8,21,22],fill=(255,225,150,255))
# 内芯高光
d.rectangle([13,10,18,20],fill=(255,247,214,255))
# 上下横条
d.rectangle([11,4,20,5],fill=(70,58,42,255))
d.rectangle([11,24,20,25],fill=(70,58,42,255))
# 提梁
d.rectangle([15,1,16,3],fill=(120,100,70,255))
# 底部光晕
d.rectangle([12,26,19,28],fill=(120,72,30,255))
im.save("site/favicon.ico", sizes=[(16,16),(32,32),(48,48)])
print("ok")
