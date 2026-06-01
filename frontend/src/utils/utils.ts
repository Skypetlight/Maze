export let myPush = (a: any[], n: any) => a.concat(n);

export let myPop = (a: any[]) => new Array(a.slice(0, a.length - 1), a[a.length - 1]);

export let reverse = (a: any[]) => a.map((_, i) => a[a.length - (i + 1)]);

export let sleep = (time: number) => new Promise((resolve) => setTimeout(resolve, time));