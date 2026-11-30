//CLASS NOTES

environmnet variable: github pr kbhi  b push nhi hoti h and external values store krte hn 


AUHTENTICATION : who u r??? is a process of confirming the identity oif a user, device, or system by validationg provided credentials brfor granting access ti a network or its resouces

******types of auhtentication:
1. password-based auhtentication: eg: username+password orrrr email+password
2. otp-based, biometrics: password vale se strong hota h ..kyoki otp hr baar new geenrate hota h 
3. BIOMETRRIC Auhtnetication : 
4. multi-factor auhtentication( MFA): 3fa , 4fa, 5fa bahuuuuut km use hota h 
-> we hvw multifactor authentication also : like otp and password both are require

AUTHENTICATION PROCESS
   user

     |
    user credentials
     |


//AUHTORIZATION: what are u allowed to do???...it is the process of deciding what an auhtnetication usre us allowed to do..
//1 role kisi 1 user k leye accessible h or udusre k leye vo accessible nhi h ...but jo sudree k leye accessible h vo phele k leye accessible nhi h 
//authenticate is the 1st step 
//then auhtorization is possible

//*******Diff bw AUHTORIZATION AND AUTHENTICATION


//PASSWORD HASHING
//data json ko as it is save krne ki jigh ham hashing kr lete hn kyoki json mi bahut sensitive info hoti hna email nad passwords vagera ki 
// ham jo stored password h usko hash mi convert kr denge .. usko email mil jaegi pr password hashed hoga so account ko access nhi kr paega hacker

//ab user apna password daalega na ki hash toh uss entered password ka hash bnega or vo hash ...stored hash k sath compare hoga if both matched then user authenticated h otherwise access deny

//hashing k leye we have a library called bcrypt

//BCRYPT :  is a password hasing library 
//3rd party library h toh download it npm i bcrypt
//import it into the userControllers.js


//*************************JSON WEB TOKEN(jwt)
// login ya jo b h signup kiya .. 1 website pr aagye
//hr request dusri request se independent hoti h ...toh  1baar login kr leya phir let say dashboard khola toh eske leye kya email and password ki need h ....dekhne mi lgta h ki nhi h ...but hr request 1 dusre se independent hita h toH BROWSER KO NHI PTA ESS SE PHELE AAP LOGIN krk aaye ho ...toh aise hr request k leye password email thodi na denge toh se use a JSON TOKEN to solve this problem

//login krk jb aao toh 1 token le kr aana uss token se m verify krta rhunga ki aap authenticated ho ya nhi

//scenario 2 --- token baar baar khud se hi manually bhjna padega....nhi ..proper code hoga toh kjhud se baar baar  nhi bhjna hoga
//backkend aapko baar baar token dega ...frontend pr aaega but agr local storage mi token save kraya h toh baar baar bhjna padega manually but cookies mi daalego toh baar baar nhi dena hoga ....bocoz COKKIES mi jo b likha hoga by default backend mi send ho jaega

//in ppr agr jwt aata h toh ppt mi chart h user login -> authentication successfull -> 

//jwt server create krta h ...client ko bhjta h ...jwt hr request k saath send hota ...server har baar verify krta h then access deta h
//server mi khyi b store nhi hoga token ...client side store hoga 
//jb phele baar login kra toh server ni token bna kr de deya cluient ko or bola ab jb b aana es stoken ko lekar aana and phir jb b user ni request bhji kisi b leye toh server dubara se generate krta h jwt(token) toh usko vo generated token or jo token aarha h usko compare kiya

//without jwt ..baar barr login krna pdta h ...dashboard khola toh login ...sales kholi toh login

//*******parts ko JWT
//1.header: contain in formation about the token...means konsi algo use ho rhui h token creation mi
//2. payload: kisi user ki identity k basis pr like kisi field k basis like name ..etc toh uss filed ko bolte hn payload 
//3. signature: 2 user hn ..or user ka naam h alex...so alex k basis pr token genrate kra leya toh payload mi rkha name:alex, role:student
//toh ab 1 user aaya h usne enter kiya name:alex, role:teacher toh ye probalmatic h toh we keep a secret key jisko signautre bolte hn .....ki role jb student h toh teacher se kaise aarhye ho ..pkdo esko


// 1 library download krni hogi ... npm i jsonwebtoken
//then go to userController


//*******ACCESS TOKEN VS REFRESH TOKEN
//Accsess and refresh token 
// we create 2 token 1. ACCCESS TOKEN: website mi sari cheje access kr paye like dashboard, naviagtion
// REFRESH TOKEN: access token ko regenerate kr paaye dubara se refresh token se 

//access token ki max validity : 2 hours and for refresh it is 7 days ...validity k baad khud se hi logout ho jata h 

//refresh token ki api rhti h usko bhjte hn dubara se acccess token generate hojata h 

//access token: ham jo b website mi saaare features ko access krte hn ...ahamari auhtenticity ko access token represent krta h 
//ACCESS TOKEN AATA H TOH PPT VALA FLOW BNA DENA ...USER LOGIN --> AUHTNETICATION SUCCESSFUL --> SERVER CREATES...

//Jjb b login krte hn 2 token genearte hote hn --> access token(store in cookies) and refresh(store in local)
//request bhjne k leye access token only 
//refesh token kbhi b regenrate nhi krana only access token regenrate hota h 
//refresh toke k keye aoi bnaenge uss api ko hit kraenge toh access token bn ajega ...agr refesh token expire hua toh LOGIN krna hi hoga

//PROTECTED RESOURCES: aaaghe vale lecs mi 

//________________________________________________________________________________________________
//***PROTECTED ROUTES: 
//JHA PR HAM KO AUTHNETICATION REQUIRED HO JATA H VO PROTECTED ROUTES HOTA h 
//.. like i cna visist amazon site but to oreder anything i need to do sign in

//protected routes eg: /profile , /dashboard , /orders, /marks, /admin

//auhtnetication middleware(auth naam se) bna do or jo b uss route ka code hoga usme auth ko use krlena h (req, res ) se phele like ... /profle, auth , (res,req){  } toh ab ye route protected ho gya h 

//no extra code in access, refresh and this protected route ..jo kr chuke vhyi bahut ho

//____________________________________________________________________________________
//RBAC (ROLE BASED ACCESS CONTROL): def from ppt


//_____________________________________
//EVENT EMITTERS: UI k bina b event listen akise hote h
// eventEmitter is a built in node.js class (in built means no npm required) .... 1 eventcreate(ON - publish) hoga or 1 hogaListner (emit- triger kr rhye hn)
//EVENT folder create krk usk ander eventEmitters.js file bna lo







