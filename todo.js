// 1. 필요한 HTML 요소들을 선택합니다.
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// 2. 폼 제출(submit) 이벤트를 처리하는 함수를 추가합니다.
todoForm.addEventListener('submit', function(event) {
    // 폼 제출 시 페이지가 새로고침되는 기본 동작을 막습니다.
    event.preventDefault();

    // 3. 입력 필드에서 사용자의 입력 값을 가져옵니다.
    const newTask = todoInput.value.trim(); // trim()으로 양쪽 공백 제거

    // 입력 값이 비어있지 않다면, 새로운 할 일을 추가합니다.
    if (newTask !== '') {
        addTask(newTask);
        todoInput.value = ''; // 입력 필드를 비웁니다.
        todoInput.focus(); // 다시 입력 필드에 포커스를 줍니다.
    }
});

// 4. 새로운 할 일을 목록에 추가하는 함수입니다.
function addTask(taskText) {
    // 새로운 <li> 요소를 생성합니다.
    const listItem = document.createElement('li');

    // 할 일 텍스트를 담을 <span> 요소를 생성합니다.
    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;

    // 삭제 버튼을 생성합니다.
    const deleteButton = document.createElement('button');
    deleteButton.textContent = '삭제';
    deleteButton.className = 'delete-btn';

    // <li>에 텍스트와 삭제 버튼을 추가합니다.
    listItem.appendChild(taskSpan);
    listItem.appendChild(deleteButton);

    // 완성된 <li>를 <ul> 목록에 추가합니다.
    todoList.appendChild(listItem);

    // 5. 할 일 항목(li)에 클릭 이벤트를 추가하여 완료 상태를 토글합니다.
    listItem.addEventListener('click', function() {
        listItem.classList.toggle('completed');
    });

    // 6. 삭제 버튼에 클릭 이벤트를 추가하여 항목을 삭제합니다.
    deleteButton.addEventListener('click', function(event) {
        event.stopPropagation(); // 이벤트 버블링을 막습니다. (li의 클릭 이벤트가 실행되지 않도록)
        todoList.removeChild(listItem);
    });
}
