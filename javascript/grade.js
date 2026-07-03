function grade(marks){
    if(marks>=90 && marks<=100){
        return "A+";
    }
    else if(marks>=80 && marks<90){
        return "A";
    }
    else if(marks>=70 && marks<80){
        return "B+";
    }
    else if(marks>=60 && marks<70){
        return "C";
    }
    else{
        return "F";
    }
}

    console.log(grade(95));
    console.log(grade(80));
    console.log(grade(60));
    console.log(grade(35));

