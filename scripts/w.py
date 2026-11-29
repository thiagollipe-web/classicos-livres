import json,sys,os
D=os.path.join(os.path.dirname(__file__),'..','src','data','summaries')
def save(slug,title,author,blocks):
    out=[{"id":f"{slug}-{i+1}","title":t,"text":x,"keyIdea":k} for i,(t,x,k) in enumerate(blocks)]
    json.dump({"slug":slug,"title":title,"author":author,"summary":out},open(f"{D}/{slug}.json","w"),ensure_ascii=False,indent=1)
