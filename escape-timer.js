// 1. 필요한 HTML 요소들을 모두 가져옵니다.
const mainUi = document.getElementById('main-ui');
const fakeCallUi = document.getElementById('fake-call-ui');
const inCallUi = document.getElementById('in-call-ui');
const statusDisplay = document.getElementById('status-display');

const callerNameElement = document.getElementById('caller-name-ios');
const inCallCallerNameElement = document.getElementById('caller-name-incall');
const callDurationElement = document.getElementById('call-duration');

const timerButtons = document.querySelectorAll('.timer-btn');
const immediateButton = document.getElementById('immediate-btn');
const declineButton = document.getElementById('decline-btn');
const acceptButton = document.getElementById('accept-btn');
const endCallButton = document.getElementById('end-call-btn');

const ringtone = document.getElementById('ringtone');

// 앱 상태 관리를 위한 변수들
let countdownIntervalId = null;
let callDurationIntervalId = null;
let currentCaller = '';

// 2. 가짜 전화를 활성화하는 함수
function triggerFakeCall(callerName = '엄마') {
    clearInterval(countdownIntervalId);
    currentCaller = callerName;

    callerNameElement.textContent = currentCaller;

    mainUi.classList.add('hidden');
    fakeCallUi.classList.remove('hidden');

    ringtone.play();
    if (navigator.vibrate) {
        navigator.vibrate([1000, 500, 1000, 500, 1000, 500]);
    }
}

// 3. 통화 중 화면을 활성화하는 함수
function startInCallView() {
    // 벨소리 및 진동 중지
    ringtone.pause();
    ringtone.currentTime = 0;
    if (navigator.vibrate) {
        navigator.vibrate(0);
    }

    // 화면 전환
    fakeCallUi.classList.add('hidden');
    inCallUi.classList.remove('hidden');

    // 통화 중 화면에 발신자 이름 설정
    inCallCallerNameElement.textContent = currentCaller;

    // 통화 시간 카운트 시작
    let callStartTime = Date.now();
    callDurationIntervalId = setInterval(() => {
        const elapsedTime = Math.floor((Date.now() - callStartTime) / 1000);
        const minutes = Math.floor(elapsedTime / 60).toString().padStart(2, '0');
        const seconds = (elapsedTime % 60).toString().padStart(2, '0');
        callDurationElement.textContent = `${minutes}:${seconds}`;
    }, 1000);
}

// 4. 앱을 초기 상태로 되돌리는 함수
function resetApp() {
    // 모든 소리, 진동, 인터벌 중지
    ringtone.pause();
    ringtone.currentTime = 0;
    if (navigator.vibrate) {
        navigator.vibrate(0);
    }
    clearInterval(countdownIntervalId);
    clearInterval(callDurationIntervalId);

    // 모든 화면 숨기기
    fakeCallUi.classList.add('hidden');
    inCallUi.classList.add('hidden');
    mainUi.classList.remove('hidden');
    
    statusDisplay.textContent = '';
    callDurationElement.textContent = '00:00';
}

// 5. 카운트다운을 업데이트하는 함수
function updateCountdown(endTime, callerName) {
    const now = Date.now();
    const remainingTime = Math.round((endTime - now) / 1000);

    if (remainingTime <= 0) {
        clearInterval(countdownIntervalId);
        statusDisplay.textContent = '';
        triggerFakeCall(callerName);
        return;
    }

    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    statusDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')} 남음`;
}

// 6. 타이머를 설정하는 함수
function startTimer(totalSeconds) {
    clearInterval(countdownIntervalId);
    const endTime = Date.now() + totalSeconds * 1000;
    updateCountdown(endTime, '엄마');
    countdownIntervalId = setInterval(() => updateCountdown(endTime, '엄마'), 1000);
}

// 7. 각 버튼에 이벤트 리스너를 추가합니다.
timerButtons.forEach(button => {
    button.addEventListener('click', () => {
        const seconds = parseInt(button.dataset.time, 10);
        startTimer(seconds);
    });
});

immediateButton.addEventListener('click', () => {
    const randomCallers = ['직장 상사', '엄마', '아빠', '팀장님', '김민준 선배'];
    const randomIndex = Math.floor(Math.random() * randomCallers.length);
    triggerFakeCall(randomCallers[randomIndex]);
});

declineButton.addEventListener('click', resetApp);
acceptButton.addEventListener('click', startInCallView);
endCallButton.addEventListener('click', resetApp);
