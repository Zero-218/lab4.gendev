const persons = {
  lenin: { born: 1870, died: 1924 },
  mao: { born: 1893, died: 1976 },
  gandhi: { born: 1869, died: 1948 },
  hirohito: { born: 1901, died: 1989 },
};

const ages = (persons) => {
    const result = {}

for(let person in persons) {
    const { born, died } = persons[person]; 
        result[person] = died - born;
    }
    
    return result;
}
    console.log(ages(persons));