export const origin = "https://developers.sautilink.com";
export const key = "76663103a505a9803a1b233ecb971438a";
export const routes = ["/","/docs/","/developers/","/api/","/sdk/","/engineering/","/opensource/"];
export const urls = routes.map(p=>origin+p);
export const keyLocation = origin+'/'+key+'.txt';
export const payload = {host:new URL(origin).hostname,key,keyLocation,urlList:urls};
