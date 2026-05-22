function reverseAlphabet(str: string): String {
    const letters = str.replace(/[0-9]/g, '').split('').reverse().join('');
    const numbers = str.replace(/[^0-9]/g, '');
    return letters + numbers;
}

console.log("Soal 1:", reverseAlphabet("NEGIE1"));

function longestWord(setence: string): String {
    const words = setence.split(' ');
    let longest = '';

    for (const word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return `${longest}: ${longest.length} character`;
}

const setence = 'Saya sangat senang mengerjakan soal algoritma';
console.log("\nSoal 2: ", longestWord(setence));

function countQuery(input: string[], query: string[]): number[] {
    return query.map(q => input.filter(item => item === q).length);
}

const INPUT = ['xc', 'dz', 'bbb', 'dz'];
const QUERY = ['bbb', 'ac', 'dz'];
console.log("\nSoal 3: ", countQuery(INPUT, QUERY));

function diagonalDifference(matrix: number[][]): number {
    let diag1 = 0;
    let diag2 = 0;
    const n = matrix.length;

    for (let i = 0; i < n; i++) {
        diag1 += matrix[i][i];
        diag2 += matrix[i][n - 1 - i];
    }

    return diag1 - diag2;
}

const matrix = [[1, 2, 0], [4, 5, 6], [7, 8, 9]];
console.log("\nSoal 4: ", diagonalDifference(matrix))