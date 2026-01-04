export class Day {
  #date; // ex. 1
  #day; // ex. 월
  #person; // ex. 광일
  #special; // ex. false

  constructor(date, day) {
    this.#date = date;
    this.#day = day;
  }

  print() {
    console.log(this.#date, this.#day);
  }
}
