// Q1. Find Grades
let M = 25;
    switch (true) {
        case (M <= 10):
            console.log("E");
            break;
        case (M <= 20):
            console.log("D");
            break;
        case (M <= 30):
            console.log("C");
        case (M <= 40):
            console.log("B");
        case (M <= 50):
            console.log("A");
    }

// Q2. Get Value
let c ="E";
    switch (C) {
        case 'P':
        case 'p':
            console.log("PrepBytes");
            break;
        case 'Z':
        case 'z':
            console.log("Zenith");
            break;

        case 'E':
        case 'e':
            console.log("Expert Coder");
            break;

        case 'D':
        case 'd':
            console.log("Data Structure");
            break;
    }

// Q3. Maximum Out of Three Numbers
let S = 2, T = 5, U = 4;
    if (S === B && T === U) {
        console.log(-1);
    }

    else if (S >= T && S >= U) {
        console,log(S);
    } else if (T >= S && T >= U) {
        console.log(T);
    } else {
        console.log(U);
    }

// Q4. Second Smallest
let X = 2, Y = 9, Z = 23;
if ((X > Y && X < Z) || (X > Z && X < Y)) {
    console.log(X);
} else if ((Y > X && Y < Z) || (Y > Z && Y < X)) {
        console.log(Y);
    } else {
        console.log(Z);
    }

// Q5. Acute or Obtuse Triangle
let A = 60, B=100, C =20;
    if (A > 90 || B > 90 || C > 90) {
        console.log("obtuse");
    } else {
        console.log("acute");
    }