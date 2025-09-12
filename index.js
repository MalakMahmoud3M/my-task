let degree =prompt (' please Entar your degree') ;
 
if ( degree > 100  || degree < 0 )
{document.writeln( ' الدرجه غير صحيحه ') 
 } else{

switch ( true) {
case (degree >=90 ):
document .writeln ( ' امتياز ') ;
break;  
 
case ( degree >= 80):
document .writeln( ' جيد جدا ');
break ;


case ( degree >= 70):
    document .writeln (' جيد ');
    break; 

case ( degree >= 50):
document .writeln( ' مقبول ');
break ;

default:
    document .writeln(' راسب ');

} 
 }
