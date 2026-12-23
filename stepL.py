p="components/tools/canvas-makers.tsx"
t=open(p).read()
# Add Both Download Function
t=t.replace("return <div className='min-h-screen bg-gradient-to-br from-pink-100", "function downBoth(){down();setTimeout(()=>{downCover();},800);}return <div className='min-h-screen bg-gradient-to-br from-pink-100",1)
# Add Both Button in Download Tab - after Download Card button
t=t.replace("Download Cover PNG</button>", "Download Cover PNG</button>")
# Add Both Button in Cover Tab - after Cover button
t=t.replace("<button onClick={downCover} className='w-full bg-black text-white py-3 rounded-xl font-bold mt-3'>Download Cover PNG</button>", "<button onClick={downCover} className='w-full bg-black text-white py-3 rounded-xl font-bold mt-3'>Download Cover PNG</button><button onClick={downBoth} className='w-full py-3 rounded-xl font-bold mt-2 text-white' style={{background:'linear-gradient(90deg,#B76E79,#B8860B)'}}>Download Both - Card + Cover</button>")
# Also Add Both Button in Download Tab
t=t.replace("Download PNG - HD Card</button>", "Download PNG - HD Card</button><button onClick={downBoth} className='w-full py-3 rounded-xl font-bold mt-2 text-white' style={{background:'linear-gradient(90deg,#B76E79,#B8860B)'}}>Download Both - Card + Cover</button>")
open(p,'w').write(t)
print("BOTH DOWNLOAD ADDED")
