export const categories = ['Research','Paper Reviews','Fundamentals','Projects','Experiments'] as const
export const slug = (name:string) => name.toLowerCase().replaceAll(' ','-')
export const tagUrl = (tag:string) => '/tags/'+encodeURIComponent(tag)+'/'
export const formatDate = (d:Date) => d.toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})
