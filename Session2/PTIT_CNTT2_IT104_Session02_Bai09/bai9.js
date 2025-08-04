const student = {
    name:"Dev",
    age: 20,
    subjects: [
        { name: "Math",score: 9},
        { name: "English",score: 7},
        { name: "Physics",score: 6},
        { name: "Literature",score:8.5}
    ]
};

function getStudentSummary(student) {
    const name = student.name;
    const age = student.age;
    const subjects = student.subjects;
    let bestSubject = subjects[0];
    let weakestSubject = subjects[0];
    let total = 0;
    

    for (let i = 0; i < subjects.length; i++) {
        // tổng điểm,
        const score = subjects[i].score;
        total += score;

        if (score > bestSubject.score) {
            bestSubject = subjects[i];
        }

        if (score < weakestSubject.score) {
            weakestSubject = subjects[i];
        }
    }
    let level;
    const average =(total/subjects.length).toFixed(2);// làm tròn 2 chữ số

    if (average < 5) {
        level = "Học sinh yếu";
    } else if (average < 6.5) {
        level = "Học sinh trung bình";
    } else if (average < 8) {
        level = "Học sinh khá";
    } else {
        level = "Học sinh giỏi";
    }

    let result = `${name} is ${age} years old.\n`+`Average score: ${average}->${level}\n` +`Best subject: ${bestSubject.name} (${bestSubject.score})\n`+`weakestSubject: ${weakestSubject.name}(${weakestSubject.score})`;
    return result;
}
console.log(getStudentSummary(student));


    