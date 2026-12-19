import bpy as b, mathutils, math,json,os
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=int(os.getenv('N','6'))
s.cycles.use_denoising=False
s.cycles.max_bounces=4
s.render.film_transparent=True
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.render.resolution_x=s.render.resolution_y=int(os.getenv('W','700'))
s.render.resolution_percentage=100
s.world=b.data.worlds.new("Daylight")
s.world.use_nodes=True
s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.52,.46,.49,1)
s.world.node_tree.nodes.get('Background').inputs[1].default_value=.64
mats={}
def xyz(a):return (a[0],-a[2],a[1])
pivots={}
for name,p in json.load(open("rig.json")).items():
 pivot=b.data.objects.new(name,None);s.collection.objects.link(pivot);pivot.location=xyz(p);pivots[name]=pivot
for d in json.load(open('room.json')):
 m=b.data.meshes.new("studio");ar=d['v'];f=d['f']
 m.from_pydata([xyz(ar[l:l+3]) for l in range(0,len(ar),3)],[],[f[l:l+3] for l in range(0,len(f),3)])
 o=b.data.objects.new("part",m);s.collection.objects.link(o)
 k=d['tex'] or str(d['color'])
 if k not in mats:
  mat=mats[k]=b.data.materials.new(k);mat.use_nodes=True
  nt=mat.node_tree;bs=nt.nodes.get('Principled BSDF')
  bs.inputs['Base Color'].default_value=(*d['color'],1)
  bs.inputs['Roughness'].default_value=.48
  if d['tex']:
   img=nt.nodes.new('ShaderNodeTexImage');img.image=b.data.images.load(os.path.abspath(k))
   nt.links.new(img.outputs[0],bs.inputs['Base Color']);nt.links.new(img.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=.64
 if d['tex']:
  uv=m.uv_layers.new()
  for l in m.loops:
   j=l.vertex_index*2;uv.data[l.index].uv=d['uv'][j:j+2]
 else:
  for p in m.polygons:p.use_smooth=True
 m.materials.append(mats[k])
 if d['role']:
  piv=pivots[d['role']];o.parent=piv;o.location=-piv.location

pivots['head'].parent=pivots['chair']
pivots['wave'].parent=pivots['chair']
for key in ['wave','head']: pivots[key].location-=pivots['chair'].location
studio=b.data.objects.new('studio',None);s.collection.objects.link(studio)
for mesh in list(s.objects):
 if mesh.type=='MESH' and not mesh.parent:mesh.parent=studio
def look(o,at):
 o.rotation_euler=(mathutils.Vector(at)-o.location).to_track_quat('-Z','Y').to_euler()
def lamp(pos,pow,col,size,kind='AREA'):
 b.ops.object.light_add(type=kind,location=pos);o=b.context.object;o.data.energy=pow;o.data.color=col;look(o,(0,0,2))
 if kind=='AREA':o.data.shape='DISK';o.data.size=size
 else:o.data.shadow_soft_size=size
lamp((2,-5,9),890,(1,.87,.77),5)
lamp((6,1,6),480,(.98,.89,1),4)
lamp((-2.9,-.4,3.94),68,(1,.67,.33),1,'POINT')
lamp((2.68,1.23,4.04),23,(1,.39,.08),.38,'POINT')
lamp((0,.8,3.5),17,(.48,.53,1),.64,'POINT')
b.ops.object.camera_add();s.camera=o=b.context.object;o.data.type='ORTHO';o.data.ortho_scale=8.34
for n in range(int(os.getenv('FIRST','0')),int(os.getenv('LAST','0'))+1):

 def smooth(x):
  x=max(0,min(1,x));return x*x*(3-2*x)
 t=n/48
 f=smooth(t);g=smooth((t-.16)/.72)
 a=.635-.47*f
 o.location=(11*math.sin(a)-f*.94,-11*math.cos(a)-f,7.42-3.67*f)
 look(o,(-.94*f,-f,2.8-.61*f))
 o.data.ortho_scale=9.35-3.86*f
 pivots['chair'].rotation_euler.z=-.95*f
 pivots['head'].rotation_euler.z=.31*f
 pivots['wave'].rotation_euler.y=.27*math.sin(4*math.pi*t)
 for group in (studio,pivots['buddy']):
  group.location.z=(-9*g if group==studio else .65-9*g)
  group.hide_render=False
 for mesh in studio.children:mesh.hide_render=g>.85
 s.render.filepath=os.path.abspath('frame%d.png'%n)
 b.ops.render.render(write_still=True)
