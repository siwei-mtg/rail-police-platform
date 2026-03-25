import svgPaths from "./svg-zl2ayuvx6x";
import clsx from "clsx";
type BackgroundImage1Props = {
  additionalClassNames?: string;
};

function BackgroundImage1({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage1Props>) {
  return (
    <div className={additionalClassNames}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">{children}</div>
    </div>
  );
}
type BackgroundImageProps = {
  additionalClassNames?: string;
};

function BackgroundImage({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImageProps>) {
  return <BackgroundImage1 additionalClassNames={clsx("relative shrink-0", additionalClassNames)}>{children}</BackgroundImage1>;
}
type TextBackgroundImageAndText1Props = {
  text: string;
};

function TextBackgroundImageAndText1({ text }: TextBackgroundImageAndText1Props) {
  return (
    <BackgroundImage additionalClassNames="h-[22.5px] w-[9px]">
      <p className="font-['Helvetica:Bold',sans-serif] leading-[22.5px] not-italic relative shrink-0 text-[15px] text-nowrap text-white">{text}</p>
    </BackgroundImage>
  );
}
type TextBackgroundImageAndTextProps = {
  text: string;
  additionalClassNames?: string;
};

function TextBackgroundImageAndText({ text, additionalClassNames = "" }: TextBackgroundImageAndTextProps) {
  return (
    <BackgroundImage1 additionalClassNames={clsx("h-[19.5px] relative shrink-0", additionalClassNames)}>
      <p className="font-['Helvetica:Regular',sans-serif] leading-[19.5px] not-italic relative shrink-0 text-[13px] text-nowrap text-white">{text}</p>
    </BackgroundImage1>
  );
}

function Container() {
  return <div className="absolute border-[#02a4ff] border-[2px_0px_0px_2px] border-solid left-0 rounded-tl-[2px] size-[16px] top-0" data-name="Container" />;
}

function Container1() {
  return <div className="absolute border-[#02a4ff] border-[2px_2px_0px_0px] border-solid left-[211px] rounded-tr-[2px] size-[16px] top-0" data-name="Container" />;
}

function Container2() {
  return <div className="absolute border-[#00d9ff] border-[0px_0px_2px_2px] border-solid left-0 rounded-bl-[2px] size-[16px] top-[313.5px]" data-name="Container" />;
}

function Container3() {
  return <div className="absolute border-[#00d9ff] border-[0px_2px_2px_0px] border-solid left-[211px] rounded-br-[2px] size-[16px] top-[313.5px]" data-name="Container" />;
}

function Container4() {
  return <div className="absolute h-[329.5px] left-0 opacity-[0.02] top-0 w-[227px]" data-name="Container" style={{ backgroundImage: "linear-gradient(124.564deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)" }} />;
}

function Container5() {
  return <div className="absolute bg-[#0f8] blur-3xl filter left-[139px] opacity-10 size-[128px] top-[-40px]" data-name="Container" />;
}

function Container6() {
  return (
    <div className="absolute content-stretch flex h-[22.5px] items-start left-0 top-0 w-[187px]" data-name="Container">
      <p className="basis-0 font-['Helvetica:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] grow leading-[22.5px] min-h-px min-w-px relative shrink-0 text-[15px] text-white tracking-[1.5px] uppercase" style={{ fontVariationSettings: "'wght' 700" }}>
        已接入数据库
      </p>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[48px] left-0 top-[34.5px] w-[187px]" data-name="Container">
      <p className="absolute font-['Helvetica:Bold',sans-serif] leading-[48px] left-0 not-italic text-[48px] text-nowrap text-white top-[-7px]">9</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Icon">
          <path d="M5 1L9 7H1L5 1Z" fill="var(--fill-0, #00FFC8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 grow h-[22.5px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Helvetica:Bold',sans-serif] leading-[22.5px] left-0 not-italic text-[#00ffc8] text-[15px] top-[-2px] w-[34px]">+5%</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-[rgba(0,255,200,0.2)] h-[32.5px] relative rounded-[8px] shrink-0 w-[67.031px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(0,255,200,0.6)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center px-[9px] py-px relative size-full">
        <Icon />
        <Text />
      </div>
    </div>
  );
}

function Text1() {
  return (
    <BackgroundImage additionalClassNames="h-[18px] w-[39.844px]">
      <p className="basis-0 font-['Helvetica:Regular','Noto_Sans_JP:Regular',sans-serif] grow leading-[18px] min-h-px min-w-px relative shrink-0 text-[#b8d4e6] text-[12px]" style={{ fontVariationSettings: "'wght' 400" }}>
        vs 昨日
      </p>
    </BackgroundImage>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[32.5px] items-center left-0 top-[98.5px] w-[187px]" data-name="Container">
      <Container8 />
      <Text1 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[61.135px] relative shrink-0 w-full" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 187 62">
        <g id="Icon">
          <g id="Vector"></g>
          <path d={svgPaths.p2a63db00} id="Vector_2" stroke="var(--stroke-0, #00D9FF)" strokeWidth="3.59615" />
          <g id="Vector_3"></g>
          <g id="Vector_4"></g>
          <g id="Vector_5"></g>
          <g id="Vector_6"></g>
          <g id="Vector_7"></g>
          <g id="Vector_8"></g>
          <g id="Vector_9"></g>
        </g>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col h-[30px] items-start left-0 top-[147px] w-[187px]" data-name="Container">
      <Icon1 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex h-[22.5px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <TextBackgroundImageAndText text="MySQL" additionalClassNames="w-[43.75px]" />
      <TextBackgroundImageAndText1 text="4" />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex h-[22.5px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <TextBackgroundImageAndText text="Oracle" additionalClassNames="w-[39.375px]" />
      <TextBackgroundImageAndText1 text="3" />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex h-[22.5px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <TextBackgroundImageAndText text="PostgreSQL" additionalClassNames="w-[72.625px]" />
      <TextBackgroundImageAndText1 text="2" />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[96.5px] items-start left-0 pb-0 pt-[13px] px-0 top-[193px] w-[187px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[1px_0px_0px] border-[rgba(0,217,255,0.4)] border-solid inset-0 pointer-events-none" />
      <Container11 />
      <Container12 />
      <Container13 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute h-[289.5px] left-[20px] top-[20px] w-[187px]" data-name="Container">
      <Container6 />
      <Container7 />
      <Container9 />
      <Container10 />
      <Container14 />
    </div>
  );
}

export default function KpiCard() {
  return (
    <div className="bg-[rgba(10,14,39,0.6)] border border-[rgba(2,164,255,0.3)] border-solid overflow-clip relative rounded-[12px] size-full" data-name="KPICard">
      <Container />
      <Container1 />
      <Container2 />
      <Container3 />
      <Container4 />
      <Container5 />
      <Container15 />
    </div>
  );
}