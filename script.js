const charset="abcdefghijklmnopqrstuvwxyz0123456789+=/_<>[]!@#$%^&*()-'\":;,?";
const n=charset.length;

function encrypt(){
  let text=btoa(document.getElementById("plaintext").value);
  let key=document.getElementById("key").value.toLowerCase();
  let result="";
  let ki=0;

  for(let i=0;i<text.length;i++){
    let c=text[i];
    let lower=c.toLowerCase();
    let pi=charset.indexOf(lower);

    if(pi===-1){
      result+=c;
      continue;
    }
    
    let k=key[ki%key.length];
    let ki_index=charset.indexOf(k);

    if(ki_index===-1){
      result+=c;
      continue;
    }

    let ci=(pi+ki_index)%n;
    let enc=charset[ci];

    if(c===c.toUpperCase()) enc=enc.toUpperCase();
    result+=enc;
    ki++;
  }
  document.getElementById("result").value=result;
}