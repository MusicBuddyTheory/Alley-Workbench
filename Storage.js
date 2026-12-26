const Store={key:'alley-night-v1',
 load(){const d={cash:0,done:0,up:{},log:[],job:null,mute:false,dim:false,ios:false};try{return{...d,...JSON.parse(localStorage.getItem(this.key))}}catch(e){return d}},
 save(s){try{localStorage.setItem(this.key,JSON.stringify(s))}catch(e){}}};
