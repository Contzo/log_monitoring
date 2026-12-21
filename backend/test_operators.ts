import { of, map, first, Subject } from "rxjs";

const origianObservable = of(1, 2, 3);

const pipedObservable = origianObservable.pipe(
  first(), // this will get only the first emitted values, the rest will be ignored
  map((x) => x * x),
);
// map is an Pipeable operator factory

console.log("----------Origianl Observable subscribe -----------");
origianObservable.subscribe((value) => console.log(`Value from original Observable: ${value}`));

console.log("----------Piped Observable subscribe -----------");
pipedObservable.subscribe((value) => console.log(`Value from piped Observable: ${value}`));

console.log("--------------Subject-------------------");
const s = new Subject<number>();
// s.subscribe((v) => console.log("A", v));
// s.next(1); // A 1
// s.subscribe((v) => console.log("B", v));
// s.next(2); // A 2, B 2
// s.next(3); // ignored
//
const doubled = s.pipe(map((value) => value * 2));
const tripled = s.pipe(map((value) => value * 3));

doubled.subscribe((value) => console.log(`Double value: ${value}`));
tripled.subscribe((value) => console.log(`Double value: ${value}`));

s.next(1);
