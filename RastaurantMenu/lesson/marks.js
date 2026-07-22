// const fruits = ["Apple", "Banane", "Orange", "Kiwi", ];

// fruits.forEach((element, index) =>{
//     console.log(`${index +1}. ${element} `);
    
// });

// const salary_list =[1200, 850, 950, 1500];
// let sum = 0;
// let hichEarning = 0;

// salary_list.forEach((element)=>{
//     sum = sum + element;

//     if(element >1000){
//         hichEarning+=1;
//     }
// });

// console.log(`mount is ${sum}`);
// console.log(`workers ${hichEarning}`);


//  const game_map = [
//      ['Трава', 'Вода'],
//     ['Лес', 'Песок']
// ];

// game_map.forEach((element, index)=>{
//     element.forEach((carrent_cell, index_cell)=>{
//         console.log(carrent_cell, index,index_cell);
// });
// });

 const department_expenses = [
     [500, 300],  // Отдел разработки
     [150, 200],  // Отдел маркетинга
    [1000, 450]  // Отдел продаж
 ];
let totalSum = 0;
department_expenses.forEach((element)=>{ // Außen der großen Arrays
    element.forEach((element_cell)=>{
        totalSum+= element_cell // innen der kleinen Arrays
    })
});

console.log(totalSum);