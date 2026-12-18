import { of, map, first } from "rxjs";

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
