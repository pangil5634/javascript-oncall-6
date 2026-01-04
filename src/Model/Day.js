export class Day {
  #date; // ex. 1
  #day; // ex. 월
  #person; // ex. 광일
  #isSpecial; // ex. false

  constructor(date, day) {
    this.#date = date.toString();
    this.#day = day;
  }

  print() {
    console.log(this.#date, this.#day);
  }

  get day() {
    return this.#day;
  }
  get date() {
    return this.#date;
  }

  get person() {
    return this.#person;
  }

  setPerson(name) {
    this.#person = name;
  }

  setIsSpecial(isSpecial) {
    this.#isSpecial = isSpecial;
  }
}
