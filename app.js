function calculateAge() {

    
    var birthDate = new Date(1970, 6, 23);
    var today = new Date();

    
    var seconds = (today - birthDate) / 1000;
    var hours = seconds / 3600;
    var days = hours / 24;
    var weeks = days / 7;
    var months = days / 30; 

    
    alert(
        "Age from 23 July 1970 till now:\n\n" +
        "Seconds: " + Math.floor(seconds) + "\n" +
        "Hours: " + Math.floor(hours) + "\n" +
        "Days: " + Math.floor(days) + "\n" +
        "Weeks: " + Math.floor(weeks) + "\n" +
        "Months (approx): " + Math.floor(months)
    );
}
