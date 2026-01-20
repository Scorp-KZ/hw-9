// Домашнее задание №9


// задача №1:
console.log("");
console.log("--- задача №1: ---");
let student = {
    name: prompt("Введите имя:"),
    age: Number(prompt("Введите возраст:")),
    subject: prompt("Введите ваш предмет:"),
    grade: prompt("Введите вашу оценку:")
};


while (isNaN(student.age) || !Number.isInteger(student.age)) { 
    console.log("Ошибка: возраст должен быть целым числом!!!"); 
    student.age = Number(prompt("Введите ваш возраст (целое число):")); 
}


console.log("");
console.log("ШАГ-1: исходные данные:");
console.log("Имя:", student.name);
console.log("Возраст:", student.age);
console.log("Предмет:", student.subject);
console.log("Оценка:", student.grade);


student.age += 5;


console.log("");
console.log("ШАГ-2: после увеличения возраста на 5:");
console.log("Имя:", student.name);
console.log("Возраст:", student.age);
console.log("Предмет:", student.subject);
console.log("Оценка:", student.grade);


// задача №2:
console.log("");
console.log("--- задача №2: ---");

const movies = [
    { title: "Начало", director: "Кристофер Нолан", year: 2010, genre: "фантастика" },
    { title: "Форрест Гамп", director: "Роберт Земекис", year: 1994, genre: "драма" },
    { title: "Криминальное чтиво", director: "Квентин Тарантино", year: 1994, genre: "боевик" },
    { title: "Зеленая миля", director: "Фрэнк Дарабонт", year: 1999, genre: "триллер" },
    { title: "Жизнь прекрасна", director: "Роберто Бениньи", year: 1997, genre: "комедия/драма" },
];

console.log("Режиссер 2-го фильма:", movies[1].director);
console.log("Жанр 4-го фильма:", movies[3].genre);


// задача №3:
console.log("");
console.log("--- задача №3: ---");

let pokupka = ["яблоки", "бананы", "молоко", "сыр", "хлеб", "шоколад"];
console.log("Исходный список для покупки (до того как передумаю)", pokupka);

pokupka.unshift("кофе");
console.log("Список покупок после добавления в начало:", pokupka);

pokupka.pop();
console.log("Список покупок после удаления последнего товара:", pokupka);

pokupka.splice(2, 1, "сок", "печенье");
console.log("Список покупок после замены третьего элемента на два новых:", pokupka);


// задача №4:
console.log("");
console.log("--- задача №4: ---");

const numbers = [52, 31, 9, 85, 31, 45];
let sum = 0;

let i = 0;
while (i < numbers.length) {
    sum += numbers[i];
    i++;
}

console.log(`Сумма всех чисел: ${sum}`);


// задача №5:
console.log("");
console.log("--- задача №5: ---");

const books = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", numberOfPages: 281, genre: "Fiction", awards: ["Pulitzer Prize", "Brotherhood Award", "Paperback of the Year"] },
  { title: "1984", author: "George Orwell", numberOfPages: 328, genre: "Dystopian", awards: ["Prometheus Hall of Fame Award", "Time's Top 100 Novels"] },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", numberOfPages: 180, genre: "Classic", awards: ["Modern Library's Top 100", "National Book Award Nominee"] },
  { title: "Moby Dick", author: "Herman Melville", numberOfPages: 635, genre: "Adventure", awards: ["Regarded as a Great American Novel", "Part of the Western Canon"] },
  { title: "Pride and Prejudice", author: "Jane Austen", numberOfPages: 432, genre: "Romance", awards: ["BBC's Big Read", "Guardian's 100 Best Novels"] }
];

for (let i = 0; i < books.length; i++) {
    console.log(`Название ${books[i].title}, Автор: ${books[i].author}, Жанр: ${books[i].genre}`);
    console.log("Награды:");
    for (let a = 0; a < books[i].awards.length; a++) {
        console.log(`${a+1}) ${books[i].awards[a]}`);  //чуть отклонился от ожидаемого результата, так как нумирация будет более приемлемым, чтобы знать количеств наград. Если строго по задаче, то: console.log(`- ${books[i].awards[a]}`);
    }
    console.log("------------");
    console.log("");
}