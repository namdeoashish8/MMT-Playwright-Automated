export class currentDateCapture {
    
    static currentDate() {
        const today = new Date();
        const day = today.getDate(); 
        const month = today.toLocaleString('en-US', { month: 'short' });  
        const weekday = today.toLocaleString('en-US', { weekday: 'short' });
        const year = today.getFullYear(); 

        const ariaLabel = `${weekday} ${month} ${day} ${year}`; //format for MMT
            return {
                ariaLabel
            };
    }

}