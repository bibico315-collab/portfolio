//==========================
    //共通:ヘッダーのリアルタイム時計
//========================== 
function updateClock(){
    const now = new Date();
    
    // 1.曜日 //
    const days =['Sun', 'Mon', 'Tues', 'Wednes', 'Thurs', 'Fri', 'Satur'];
    const day = days[now.getDay()];
    
    // 2.年、月、日 //
    const year = now.getFullYear();
    const month = String(now.getMonth()+1).padStart(2, '0');// 月は0から始まるので+1
    const date = String(now.getDate()).padStart(2, '0');// Stringで囲んで.padStartで頭に0をつけれる


    // 3.時間、分、秒(1桁の時は頭に0をつける処理) //
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    // 4.AM、PMの判定 //
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // 12時間表示(24時間制なら消してok) //
    hours = hours % 12;
    hours = hours ? hours : 12;//0時は12時にする！
    const formattedHours = String(hours).padStart(2, '0');

    // 5. 画面に表示する文字の並び替え
    const clockText = `${day}day ${month}.${date}.${year}, ${formattedHours}:${minutes}:${seconds}${ampm}`;

    //HTMLの指定した場所に文字を流し込む
    const clockElements = document.querySelectorAll('.realtime-clock');
    clockElements.forEach(element => {
        element.textContent = clockText;
    });
}

//ページを開いた瞬間に1回実行 //
updateClock();

//1秒(1000ミリ秒)ごと時計を更新し続ける //
setInterval(updateClock, 1000);


//=============================================
    //モバイル版:about-attitude:タップで画像切り替え
//=============================================

const attitudeWraps = document.querySelectorAll('.attitude-wrap');

attitudeWraps.forEach(wrap =>{
    const image = wrap.querySelector('.attitude-image');
    
    // タップされた時の動作 //
    wrap.addEventListener('click', () => {
        image.classList.toggle('is-active');
    });
});


//  モバイル版:work-その他の制作物:カルーセル  //
if (document.querySelector('.other-swiper')) {

const swiper = new Swiper(".other-swiper",{
    
    loop: true,
    
    watchOverflow:false,
    
    autoplay:{
        delay: 3000,
        disableOnInteraction: false,
    },
    
    pagination:{
        el: ".swiper-pagination",
        type: "fraction",
        
        renderFraction: function (currentClass, totalClass) {
        return '<span class="' + currentClass + '"></span>' +
               '<span class="slash"> / </span>' +
               '<span class="' + totalClass + '"></span>';
        },
        
        
        formatFractionCurrent: function (number) {
            return number < 10 ? "0" +number : number;
        },
        
        formatFractionTotal: function (number) {
            return number < 10 ? "0" + number : number;
        }
    }
});
}