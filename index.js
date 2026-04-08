var Isstop= true;
var s=0;
var m=0;
var h=0;
function start(){
    if(Isstop==true){
        Isstop=false;
        timer();
    }

}
function timer(){
    if(Isstop==false){
        s=parseInt(s);
        m=parseInt(m);
        h=parseInt(h);
        s++;
        if(s==60){
            s=0;
            m++;
       }  
       if(m==60){
                m=0;
                h++;
            }
        if(s<10){
            s="0"+s;
        }
        if(m<10){
            m="0"+m;
        }
        if(h<10){
            h="0"+h;
        }
        o.innerHTML=h+":"+m+":"+s;

        setTimeout("timer()",1000);
    }

}
function stop(){
    Isstop=true;

}
function reset(){
    Isstop=true;
    s=0;
    m=0;
    h=0;
    o.innerHTML="00:00:00";
}
