let foods = [];

function addFood() {
    const name = document.getElementById('foodName').value;
    const expiry = document.getElementById('expiryDate').value;
    const storage = document.getElementById('storageType').value;
    
    if (!name || !expiry) {
        alert("식재료 이름과 유통기한을 모두 입력해주세요!");
        return;
    }
    
    foods.push({ name, expiry, storage });
    
    // 입력창 초기화
    document.getElementById('foodName').value = '';
    document.getElementById('expiryDate').value = '';
    
    render();
}

function render() {
    const list = document.getElementById('foodList');
    list.innerHTML = '';
    
    // 유통기한 순으로 정렬 (가장 촉박한 게 위로)
    foods.sort((a, b) => new Date(a.expiry) - new Date(b.expiry));
    
    foods.forEach((food, index) => {
        const today = new Date();
        today.setHours(0,0,0,0); // 날짜 비교를 위해 시간 초기화
        const expiryDate = new Date(food.expiry);
        expiryDate.setHours(0,0,0,0);
        
        // 남은 일수 계산
        const diffTime = expiryDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        const li = document.createElement('li');
        
        // 3일 이하로 남았을 때 'urgent' 클래스 추가
        if (diffDays <= 3) {
            li.className = 'urgent';
        }
        
        // D-day 표시 텍스트
        let dDayText = `D-${diffDays}`;
        if (diffDays === 0) dDayText = "D-Day";
        if (diffDays < 0) dDayText = `만료 ${Math.abs(diffDays)}일 지남`;

        const storageClass = food.storage === '냉장' ? 'fridge' : 'freezer';
        
        li.innerHTML = `
            <div>
                <span class="badge ${storageClass}">${food.storage}</span>
                <span><b>${food.name}</b> (${food.expiry})</span>
                <span style="margin-left: 10px; color: ${diffDays <= 3 ? '#e53935' : '#777'}">${dDayText}</span>
            </div>
            <button class="delete-btn" onclick="deleteFood(${index})">먹음/버림</button>
        `;
        list.appendChild(li);
    });
}

function deleteFood(index) {
    foods.splice(index, 1);
    render();
}
