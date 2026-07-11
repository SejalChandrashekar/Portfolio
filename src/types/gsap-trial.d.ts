declare module "gsap-trial/ScrollSmoother" {
  export class ScrollSmoother {
    static create(vars?: any): ScrollSmoother;
    static refresh(force?: boolean): void;
    paused(value?: boolean): ScrollSmoother;
    scrollTop(value?: number): ScrollSmoother;
    scrollTo(...args: any[]): ScrollSmoother;
    kill(): void;
  }
}

declare module "gsap-trial/SplitText" {
  export class SplitText {
    constructor(target: any, vars?: any);
    chars: any[];
    words: any[];
    lines: any[];
    revert(): void;
  }
}
