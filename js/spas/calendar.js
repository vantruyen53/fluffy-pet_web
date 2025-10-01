const calenderEl = document.getElementById('calendar');
    const monthYear = document.getElementById('monthYear');
    let currentDate = new Date();
         
    const today  = new Date();
    today.setHours(0,0,0,0);

    renderCalendar(currentDate);
    seletedDate();

    function renderCalendar(date = new Date()){
        calenderEl.innerHTML = '';

        const year = date.getFullYear();
        const month = date.getMonth();
        const today = new Date();

        const totalDay = new Date(year, month + 1, 0).getDate();
        const firstOfMonth = new Date(year, month, 1).getDay();

        monthYear.textContent = date.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
        });

        const weekDays = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
        weekDays.forEach(day =>{
            const dayEl = document.createElement('div');
            dayEl.className = 'day-name';
            dayEl.textContent = day;
            calenderEl.appendChild(dayEl);
         })

        for (let i = 0; i < firstOfMonth; i++){
            calenderEl.appendChild(document.createElement('div'));
        }

        for(let day = 1; day <= totalDay; day ++){
             const dateStr = `${year}-${String(month +1).padStart(2,"0")}-${String(day).padStart(2, "0")}`;

            const cell = document.createElement('div');
            cell.className = 'day';
            cell.dataset.date = `${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}-${year}`;

            if(day === today.getDate() && month === today.getMonth() &&year === today.getFullYear()){
                cell.classList.add('today');
            }

            // Ban past day in calendar
            if((day < today.getDate() && month === today.getMonth() && year === today.getFullYear()) || (month < today.getMonth() && year === today.getFullYear()) || year < today.getFullYear()){
                cell.classList.add('past-day');
            };

            const dateEl = document.createElement("div");
            dateEl.className = "date-number";
            dateEl.textContent = day;
            cell.appendChild(dateEl);

            calenderEl.appendChild(cell);

                    
       }
    }
    function changeMonth(offset) {
        currentDate.setMonth(currentDate.getMonth() + offset);
        renderCalendar(currentDate);
        seletedDate();
    }
    function seletedDate(){
        const days = document.querySelectorAll('.day');
        let date = "";
        days.forEach((day) =>{
                day.onclick = () =>{
                    date = day.dataset.date;
                    console.log(date);
                    days.forEach((reMoveDay) =>{
                        reMoveDay.classList.remove('choosed');
                    })
                    day.classList.add('choosed');
                }
        })
    }
