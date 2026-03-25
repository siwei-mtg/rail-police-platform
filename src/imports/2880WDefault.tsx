import svgPaths from "./svg-hue4acsvu4";
import imgOpenShiftLogo from "figma:asset/7917b931fea4f44b33b0b00b3586fa97a1b24ed1.png";
import imgAvatar from "figma:asset/08604413f52153ec6387cd2dcb683d49b46c1a55.png";
import { imgGroup } from "./svg-qxko6";

function DivCol() {
  return <div className="flex-[1_0_0] min-h-px min-w-px self-stretch" data-name="div.col" />;
}

function DivRow() {
  return (
    <div className="absolute content-stretch flex flex-wrap items-start justify-center left-0 right-0 top-[75.98px]" data-name="div.row">
      <DivCol />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[1.49%_1.09%_6.45%_3.32%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.003px_-0.006px] mask-size-[43.02px_36.82px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 43.0183 36.8235">
        <g id="Group">
          <path d={svgPaths.p1784900} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.pafeda00} fill="var(--fill-0, #ECF9E8)" id="Vector_2" />
          <path d={svgPaths.p34150af0} fill="var(--fill-0, #C9F9BB)" id="Vector_3" />
          <path d={svgPaths.p25836e00} fill="var(--fill-0, #51A33D)" id="Vector_4" />
          <path d={svgPaths.p2c77c400} fill="var(--fill-0, #C9F9BB)" id="Vector_5" />
          <path d={svgPaths.p3121a200} fill="var(--fill-0, #7FDB65)" id="Vector_6" />
          <path d={svgPaths.p36600e00} fill="var(--fill-0, #51A33D)" id="Vector_7" />
          <path d={svgPaths.pfefdc00} fill="var(--fill-0, #51A33D)" id="Vector_8" />
          <path d={svgPaths.pe142780} fill="var(--fill-0, #9FF487)" id="Vector_9" />
          <path d={svgPaths.p180f51b0} fill="var(--fill-0, #7FDB65)" id="Vector_10" />
          <path d={svgPaths.p363b3d00} fill="var(--fill-0, #C9F9BB)" id="Vector_11" />
          <path d={svgPaths.p1a79c800} fill="var(--fill-0, #7FDB65)" id="Vector_12" />
          <path d={svgPaths.p309489f0} fill="var(--fill-0, #51A33D)" id="Vector_13" />
          <path d={svgPaths.p1d09bf00} fill="var(--fill-0, #C9F9BB)" id="Vector_14" />
          <path d={svgPaths.p13f00c00} fill="var(--fill-0, #7FDB65)" id="Vector_15" />
          <path d={svgPaths.p2bb29380} fill="var(--fill-0, #51A33D)" id="Vector_16" />
          <path d={svgPaths.p1428d200} fill="var(--fill-0, #51A33D)" id="Vector_17" />
          <path d={svgPaths.p39b23a80} fill="var(--fill-0, #7FDB65)" id="Vector_18" />
          <path d={svgPaths.p13f04700} fill="var(--fill-0, #7FDB65)" id="Vector_19" />
          <path d={svgPaths.pb387880} fill="var(--fill-0, #7FDB65)" id="Vector_20" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[1.47%_1.09%_6.48%_3.31%]" data-name="Clip path group">
      <Group />
    </div>
  );
}

function PromoIconD8D6F305Svg() {
  return (
    <div className="h-[40px] overflow-clip relative shrink-0 w-[45px]" data-name="promo-icon.d8d6f305.svg">
      <div className="absolute inset-[0_11.11%_0_0]" data-name="Vector">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
            <path d={svgPaths.p38d3e400} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
      <ClipPathGroup />
    </div>
  );
}

function PromoIconD8D6F305SvgFill() {
  return (
    <div className="content-stretch flex flex-col h-[39.96px] items-center justify-center overflow-clip relative shrink-0 w-[44.98px]" data-name="promo-icon.d8d6f305.svg fill">
      <PromoIconD8D6F305Svg />
    </div>
  );
}

function BannerIcon() {
  return (
    <div className="relative shrink-0" data-name="Banner icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit]">
        <PromoIconD8D6F305SvgFill />
      </div>
    </div>
  );
}

function H() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="h3">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[16px]">
        <p className="css-ew64yg leading-[24px]">Get easier payroll in 2026 — PLUS 6 FREE months</p>
      </div>
    </div>
  );
}

function P() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="p">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[16px]">
        <p className="css-ew64yg leading-[24px]">Find out how our preferred partner, Rippling, can help you automate everything from error-free payroll runs in just 90 seconds to compliance and benefits. Terms apply.</p>
      </div>
    </div>
  );
}

function DivOfferText() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="div.offer-text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15.99px] items-start relative w-full">
        <H />
        <P />
      </div>
    </div>
  );
}

function ButtonBtn() {
  return (
    <div className="bg-[#2a8712] relative rounded-[4px] shrink-0" data-name="button.btn">
      <div aria-hidden="true" className="absolute border border-[#2a8712] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[10.5px] py-[7.5px] relative">
        <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white uppercase">
          <p className="css-ew64yg leading-[16px]">Book my demo</p>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="flex-[1_0_0] h-[17.48px] min-h-px min-w-px relative" data-name="Frame">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute inset-[20.33%]" data-name="Vector">
          <div className="absolute inset-0" style={{ "--fill-0": "rgba(107, 114, 128, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3833 10.3715">
              <path clipRule="evenodd" d={svgPaths.p3f4e1930} fill="var(--fill-0, #6B7280)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function ButtonMantineFocusAuto() {
  return (
    <div className="bg-white min-h-[28px] min-w-[28px] relative rounded-[13.99px] shrink-0 size-[28px]" data-name="button.mantine-focus-auto">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-[13.99px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center min-h-[inherit] min-w-[inherit] pl-[5.74px] pr-[4.76px] py-[1.5px] relative size-full">
        <Frame />
      </div>
    </div>
  );
}

function DivRipplingTopBanner() {
  return (
    <div className="bg-[#c9f9bb] relative shrink-0 w-full" data-name="div.rippling-top-banner">
      <div aria-hidden="true" className="absolute border-[#7fdb65] border-b-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center pb-[17.5px] pt-[16px] px-[24px] relative w-full">
          <BannerIcon />
          <DivOfferText />
          <ButtonBtn />
          <ButtonMantineFocusAuto />
        </div>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p323ea6f0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon() {
  return (
    <div className="content-stretch flex flex-col h-[17.48px] items-center relative shrink-0 w-[15.98px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore />
    </div>
  );
}

function H1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.75px] relative shrink-0 w-full" data-name="h4">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white">
        <p className="css-ew64yg leading-[18px]">{`Publish & Notify`}</p>
      </div>
    </div>
  );
}

function Span() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.51px] relative shrink-0 w-full" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white">
        <p className="css-ew64yg leading-[16px]">2 changes</p>
      </div>
    </div>
  );
}

function DivPublisherContent() {
  return (
    <div className="content-stretch flex flex-col gap-[3.99px] items-start relative self-stretch shrink-0" data-name="div.publisher-content">
      <H1 />
      <Span />
    </div>
  );
}

function DivPublisherBody() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="div.publisher-body">
      <IWiwIcon />
      <DivPublisherContent />
    </div>
  );
}

function SpanM811560B() {
  return (
    <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-name="span.m_811560b9">
      <DivPublisherBody />
    </div>
  );
}

function SpanM80F1301B() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[177.05px]" data-name="span.m_80f1301b">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
        <SpanM811560B />
      </div>
    </div>
  );
}

function ButtonMantineFocusAuto1() {
  return (
    <div className="bg-[#996b00] flex-[1_0_0] h-[73.99px] min-h-px min-w-px relative rounded-bl-[8px] rounded-tl-[8px]" data-name="button.mantine-focus-auto">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-bl-[8px] rounded-tl-[8px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[17.5px] py-[1.5px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0.15)] blur-[6px] inset-[-72.44px_0.52px_73.47px_0.52px] opacity-0 rounded-[8px]" data-name="::before" />
          <SpanM80F1301B />
        </div>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p38379800} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore1() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon1 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon1() {
  return (
    <div className="content-stretch flex flex-col h-[17.48px] items-center relative shrink-0 w-[15.98px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore1 />
    </div>
  );
}

function SpanM811560B1() {
  return (
    <div className="content-stretch flex h-full items-center overflow-clip pb-[27.52px] pt-[25.99px] relative shrink-0" data-name="span.m_811560b9">
      <IWiwIcon1 />
    </div>
  );
}

function SpanM80F1301B1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="span.m_80f1301b">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <SpanM811560B1 />
      </div>
    </div>
  );
}

function PublishNotifyControls() {
  return (
    <div className="bg-[#996b00] content-stretch flex flex-col h-[73.99px] items-start justify-center px-[9.5px] py-[1.5px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0" data-name="Publish & Notify Controls">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-br-[8px] rounded-tr-[8px]" />
      <SpanM80F1301B1 />
      <div className="absolute bg-[rgba(255,255,255,0.15)] blur-[6px] inset-[-72.44px_0.52px_73.47px_0.51px] opacity-0 rounded-[8px]" data-name="::before" />
    </div>
  );
}

function DivSchedulePublishButton() {
  return (
    <div className="content-stretch flex items-start max-w-[247px] min-w-[247px] relative shrink-0 w-full" data-name="div.schedule-publish-button">
      <ButtonMantineFocusAuto1 />
      <PublishNotifyControls />
    </div>
  );
}

function DivSchedulePublishButtonMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[263px] min-w-[263px] pr-[16px] right-[2553px] top-0" data-name="div.schedule-publish-button:margin">
      <DivSchedulePublishButton />
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p38379800} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore2() {
  return (
    <div className="absolute content-stretch flex flex-col h-[17.48px] items-start left-[281.95px] top-[14.49px] w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon2 />
        </div>
      </div>
    </div>
  );
}

function ButtonDialogMantineJrgy5HhovTarget() {
  return (
    <div className="h-[41.98px] relative shrink-0 w-[305.93px]" data-name="button dialog#mantine-jrgy5hhov-target">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[34px] justify-center leading-[0] left-[calc(50%-9.83px)] not-italic text-[30px] text-black text-center top-[calc(50%-1.25px)] w-[270.285px]">
        <p className="css-4hzbpn leading-[34px]">Jan 25 – Jan 31, 2026</p>
      </div>
      <SpanH2DRemoveBefore2 />
    </div>
  );
}

function DivToolbarDate() {
  return (
    <div className="absolute content-stretch flex items-center left-[270.96px] right-[2225.05px] top-0" data-name="div.toolbar-date">
      <ButtonDialogMantineJrgy5HhovTarget />
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p255d2100} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore3() {
  return (
    <div className="content-stretch flex flex-col h-[17.48px] items-start relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon3 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon2() {
  return (
    <div className="content-stretch flex h-[17.48px] items-start relative shrink-0 w-[15.98px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore3 />
    </div>
  );
}

function DivButtonContents() {
  return (
    <div className="relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[1.01px] relative">
        <IWiwIcon2 />
      </div>
    </div>
  );
}

function ButtonBtn1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center mr-[-1px] px-[9.82px] py-[7.996px] relative rounded-bl-[3.2px] rounded-tl-[3.2px] shrink-0" data-name="button.btn">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-bl-[3.2px] rounded-tl-[3.2px]" />
      <DivButtonContents />
    </div>
  );
}

function DivButtonContents1() {
  return (
    <div className="relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[3.53px] pt-[2.49px] relative">
        <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] text-center uppercase">
          <p className="css-ew64yg leading-[16px]">Today</p>
        </div>
      </div>
    </div>
  );
}

function ButtonBtn2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center max-w-[152px] px-[9.5px] py-[5.5px] relative shrink-0" data-name="button.btn">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none" />
      <DivButtonContents1 />
    </div>
  );
}

function ButtonBtnMargin() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[151px] mr-[-1px] relative shrink-0" data-name="button.btn:margin">
      <ButtonBtn2 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.pfc2da80} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore4() {
  return (
    <div className="content-stretch flex flex-col h-[17.48px] items-start relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon4 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon3() {
  return (
    <div className="content-stretch flex h-[17.48px] items-start relative shrink-0 w-[15.98px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore4 />
    </div>
  );
}

function DivButtonContents2() {
  return (
    <div className="relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[1.01px] relative">
        <IWiwIcon3 />
      </div>
    </div>
  );
}

function ButtonBtn3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center px-[9.82px] py-[7.996px] relative rounded-br-[3.2px] rounded-tr-[3.2px] shrink-0" data-name="button.btn">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-br-[3.2px] rounded-tr-[3.2px]" />
      <DivButtonContents2 />
    </div>
  );
}

function ButtonBtnMargin1() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-1px] relative shrink-0" data-name="button.btn:margin">
      <ButtonBtn3 />
    </div>
  );
}

function DivBtnGroup() {
  return (
    <div className="content-stretch flex items-start pr-px relative self-stretch shrink-0" data-name="div.btn-group">
      <ButtonBtn1 />
      <ButtonBtnMargin />
      <ButtonBtnMargin1 />
    </div>
  );
}

function DivDateNav() {
  return (
    <div className="absolute content-stretch flex items-start left-[598.95px] min-h-[34px] top-[3.99px]" data-name="div.date-nav">
      <DivBtnGroup />
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.4904">
        <g id="Icon">
          <path d={svgPaths.p20b6d180} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon5 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[13.99px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore5 />
    </div>
  );
}

function DivButtonContents3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[33px]" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <IWiwIcon4 />
      </div>
    </div>
  );
}

function AutoAssignShifts() {
  return (
    <div className="bg-[#f3f5f7] content-stretch flex flex-col items-start justify-center p-[1.5px] relative rounded-[3.2px] shrink-0 size-[36px]" data-name="Auto assign shifts">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-[3.2px]" />
      <DivButtonContents3 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5">
        <g id="Icon">
          <path d={svgPaths.p657b480} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon6 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[13.99px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore6 />
    </div>
  );
}

function DivButtonContents4() {
  return (
    <div className="h-[33px] relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center pl-[9.49px] pr-[9.52px] relative">
        <IWiwIcon5 />
      </div>
    </div>
  );
}

function BulkEditShifts() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-start justify-center min-w-[36px] p-[1.5px] relative rounded-[3.2px] shrink-0" data-name="Bulk edit shifts">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-[3.2px]" />
      <DivButtonContents4 />
    </div>
  );
}

function SpanBulkEditWrapper() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="span#bulk-edit-wrapper">
      <BulkEditShifts />
    </div>
  );
}

function Icon7() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5">
        <g id="Icon">
          <path d={svgPaths.pfb67b80} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon7 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[13.99px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore7 />
    </div>
  );
}

function DivButtonContents5() {
  return (
    <div className="h-[33px] relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center pl-[9.49px] pr-[9.52px] relative">
        <IWiwIcon6 />
      </div>
    </div>
  );
}

function CopyPreviousWeeksShifts() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-start justify-center min-w-[36px] p-[1.5px] relative rounded-[3.2px] shrink-0" data-name="Copy previous week\'s shifts.">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-[3.2px]" />
      <DivButtonContents5 />
    </div>
  );
}

function SpanCopyShiftsWrapper() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="span#copy-shifts-wrapper">
      <CopyPreviousWeeksShifts />
    </div>
  );
}

function Icon8() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.4904">
        <g id="Icon">
          <path d={svgPaths.p217ba100} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon8 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[13.99px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore8 />
    </div>
  );
}

function DivButtonContents6() {
  return (
    <div className="h-[33px] relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center pl-[9.5px] pr-[9.51px] relative">
        <IWiwIcon7 />
      </div>
    </div>
  );
}

function ScheduleTemplates() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-start justify-center min-w-[36px] p-[1.5px] relative rounded-[3.2px] shrink-0" data-name="Schedule Templates">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-[3.2px]" />
      <DivButtonContents6 />
    </div>
  );
}

function SpanTemplateActionWrapper() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="span#template-action-wrapper">
      <ScheduleTemplates />
    </div>
  );
}

function Icon9() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.4904">
        <g id="Icon">
          <path d={svgPaths.p3ff57c00} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon9 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[13.99px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore9 />
    </div>
  );
}

function DivButtonContents7() {
  return (
    <div className="h-[33px] relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center pl-[9.49px] pr-[9.52px] relative">
        <IWiwIcon8 />
      </div>
    </div>
  );
}

function MoreActions() {
  return (
    <div className="bg-white content-stretch flex h-[36px] items-start justify-center min-w-[36px] p-[1.5px] relative rounded-[3.2px] shrink-0" data-name="more actions">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-[3.2px]" />
      <DivButtonContents7 />
    </div>
  );
}

function SpanWrenchMenu() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="span#wrench-menu">
      <MoreActions />
    </div>
  );
}

function DivToolbarActions() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-start justify-center left-[2604.05px] top-[2.98px]" data-name="div.toolbar-actions">
      <AutoAssignShifts />
      <SpanBulkEditWrapper />
      <SpanCopyShiftsWrapper />
      <SpanTemplateActionWrapper />
      <SpanWrenchMenu />
    </div>
  );
}

function Span1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[1.26px] relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[16px]">
        <p className="css-ew64yg leading-[28px]">Viewing the schedule</p>
      </div>
    </div>
  );
}

function Span2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[1.26px] relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[16px]">
        <p className="css-ew64yg leading-[28px]">by</p>
      </div>
    </div>
  );
}

function SpanInlineSelectButtonLabel() {
  return (
    <div className="h-[28.01px] overflow-clip relative shrink-0 w-[37.36px]" data-name="span.inline-select__button-label">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[28px] justify-center leading-[0] left-[calc(50%+0.16px)] not-italic text-[#333] text-[16px] text-center top-[12.75px] w-[37.674px]">
        <p className="css-4hzbpn leading-[28px]">Week</p>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p38379800} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore10() {
  return (
    <div className="content-stretch flex flex-col h-[17.48px] items-start relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon10 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon9() {
  return (
    <div className="content-stretch flex items-center pb-[1.5px] relative shrink-0 size-[15.98px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore10 />
    </div>
  );
}

function DivButtonContents8() {
  return (
    <div className="content-stretch flex gap-[3.99px] items-center justify-center relative shrink-0 w-full" data-name="div.button-contents">
      <SpanInlineSelectButtonLabel />
      <IWiwIcon9 />
    </div>
  );
}

function ButtonBtn4() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[8px] relative rounded-[3.2px] shrink-0" data-name="button.btn">
      <DivButtonContents8 />
    </div>
  );
}

function DivScheduleRangeSelectContainer() {
  return (
    <div className="content-stretch flex gap-[1.99px] items-end relative shrink-0" data-name="div#schedule-range-select-container">
      <Span2 />
      <ButtonBtn4 />
    </div>
  );
}

function DivBreakpointSplit() {
  return (
    <div className="content-stretch flex gap-[3.98px] items-center relative shrink-0" data-name="div.breakpoint-split">
      <Span1 />
      <DivScheduleRangeSelectContainer />
    </div>
  );
}

function Span3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[1.26px] relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[16px]">
        <p className="css-ew64yg leading-[28px]">as</p>
      </div>
    </div>
  );
}

function SpanInlineSelectButtonLabel1() {
  return (
    <div className="h-[28.01px] overflow-clip relative shrink-0 w-[38.16px]" data-name="span.inline-select__button-label">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[28px] justify-center leading-[0] left-[calc(50%+0.16px)] not-italic text-[#333] text-[16px] text-center top-[12.75px] w-[38.476px]">
        <p className="css-4hzbpn leading-[28px]">Users</p>
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p38379800} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore11() {
  return (
    <div className="content-stretch flex flex-col h-[17.48px] items-start relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon11 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon10() {
  return (
    <div className="content-stretch flex items-center pb-[1.5px] relative shrink-0 size-[15.98px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore11 />
    </div>
  );
}

function DivButtonContents9() {
  return (
    <div className="content-stretch flex gap-[3.98px] items-center justify-center relative shrink-0 w-full" data-name="div.button-contents">
      <SpanInlineSelectButtonLabel1 />
      <IWiwIcon10 />
    </div>
  );
}

function ButtonBtn5() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[8px] relative rounded-[3.2px] shrink-0" data-name="button.btn">
      <DivButtonContents9 />
    </div>
  );
}

function DivScheduleViewSelectContainer() {
  return (
    <div className="content-stretch flex gap-[1.99px] items-end relative shrink-0" data-name="div#schedule-view-select-container">
      <Span3 />
      <ButtonBtn5 />
    </div>
  );
}

function DivViewOptions() {
  return (
    <div className="absolute content-center flex flex-wrap gap-[0px_3.99px] items-center left-[270.96px] px-[8px] right-[-0.01px] top-[44.71px]" data-name="div.view-options">
      <DivBreakpointSplit />
      <DivScheduleViewSelectContainer />
    </div>
  );
}

function DivScheduleToolbar() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="div.schedule-toolbar">
      <DivSchedulePublishButtonMargin />
      <DivToolbarDate />
      <DivDateNav />
      <DivToolbarActions />
      <DivViewOptions />
    </div>
  );
}

function DivSchedulerHeader() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="div.scheduler-header">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pl-[24px] pr-[40px] py-[24px] relative w-full">
          <DivScheduleToolbar />
        </div>
      </div>
    </div>
  );
}

function Div() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative" data-name="div">
      <div className="flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[16px] w-full">
        <p className="css-4hzbpn leading-[18px]">Scheduler set up</p>
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="h-[16.49px] relative w-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16.4897">
        <g id="Icon">
          <path d={svgPaths.p371f0f00} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore12() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon12 />
        </div>
      </div>
    </div>
  );
}

function DivButtonContents10() {
  return (
    <div className="relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[6.52px] relative">
        <SpanH2DRemoveBefore12 />
      </div>
    </div>
  );
}

function ButtonBtn6() {
  return (
    <div className="content-stretch flex flex-col items-start p-[1.5px] relative rounded-[3.2px] shrink-0" data-name="button.btn">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[3.2px]" />
      <DivButtonContents10 />
    </div>
  );
}

function DivTitle() {
  return (
    <div className="content-stretch flex items-end mb-[-0.7px] relative shrink-0 w-full" data-name="div.title">
      <div className="flex flex-[1_0_0] flex-row items-end self-stretch">
        <Div />
      </div>
      <ButtonBtn6 />
    </div>
  );
}

function P1() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.7px] pb-[17.43px] relative shrink-0 w-full" data-name="p">
      <div className="flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[24px] not-italic relative shrink-0 text-[#333] text-[16px] w-full">
        <p className="css-4hzbpn mb-0">{`Keep going! You're doing a`}</p>
        <p className="css-4hzbpn">great job! 🎉</p>
      </div>
    </div>
  );
}

function DivButtonContents11() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[1.48px] relative w-full">
        <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white uppercase">
          <p className="css-ew64yg leading-[21px]">Guided set up</p>
        </div>
      </div>
    </div>
  );
}

function ButtonBtn7() {
  return (
    <div className="bg-[#2a8712] mb-[-0.7px] relative rounded-[3.2px] shrink-0 w-full" data-name="button.btn">
      <div aria-hidden="true" className="absolute border border-[#2a8712] border-solid inset-0 pointer-events-none rounded-[3.2px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pb-[7.98px] pt-[6.5px] px-[14.3px] relative w-full">
          <DivButtonContents11 />
        </div>
      </div>
    </div>
  );
}

function DivSidebarOnboardingBox() {
  return (
    <div className="absolute bg-[#ebffe7] content-stretch flex flex-col items-start left-[24px] pb-[16.68px] pt-[15.24px] px-[16px] right-[24px] rounded-[4px] top-[24px]" data-name="div.sidebar-onboarding-box">
      <DivTitle />
      <P1 />
      <ButtonBtn7 />
    </div>
  );
}

function H4SidebarSectionHeader() {
  return (
    <div className="absolute bg-[#f3f5f7] content-stretch flex h-[39.98px] items-center left-0 pb-[12.38px] pl-[24px] pt-[10.6px] right-0 top-[207.92px]" data-name="h4.sidebar-section-header">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[14px]">
        <p className="css-ew64yg leading-[16.8px]">Filters</p>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p12ec16c0} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore13() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon13 />
        </div>
      </div>
    </div>
  );
}

function IWiwIconMargin() {
  return (
    <div className="absolute content-stretch flex flex-col h-[20.55px] items-start left-0 pr-[8px] top-[1.71px]" data-name="i.wiw-icon:margin">
      <SpanH2DRemoveBefore13 />
    </div>
  );
}

function DivListTitle() {
  return (
    <div className="h-[24px] relative shrink-0 w-[205.48px] z-[2]" data-name="div.list-title">
      <IWiwIconMargin />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] h-[24px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[16px] top-[calc(50%-0.75px)] w-[61.819px]">
        <p className="css-4hzbpn leading-[24px]">Positions</p>
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p38379800} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore14() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon14 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon11() {
  return (
    <div className="content-stretch flex flex-col h-[20.55px] items-start relative shrink-0 w-[16.01px] z-[1]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore14 />
    </div>
  );
}

function DivSidebarCollapseHeader() {
  return (
    <div className="content-stretch flex isolate items-start justify-center py-[13px] relative shrink-0 w-full" data-name="div.sidebar-collapse-header">
      <DivListTitle />
      <IWiwIcon11 />
    </div>
  );
}

function DivCol1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative self-stretch" data-name="div.col">
      <DivSidebarCollapseHeader />
    </div>
  );
}

function DivRow1() {
  return (
    <div className="content-stretch flex flex-wrap items-start justify-center relative shrink-0 w-full" data-name="div.row">
      <DivCol1 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p179f6380} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore15() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon15 />
        </div>
      </div>
    </div>
  );
}

function IWiwIconMargin1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[20.55px] items-start left-0 pr-[8px] top-[1.71px]" data-name="i.wiw-icon:margin">
      <SpanH2DRemoveBefore15 />
    </div>
  );
}

function DivListTitle1() {
  return (
    <div className="h-[24px] relative shrink-0 w-[205.48px] z-[2]" data-name="div.list-title">
      <IWiwIconMargin1 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] h-[24px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[16px] top-[calc(50%-0.75px)] w-[59.211px]">
        <p className="css-4hzbpn leading-[24px]">Job sites</p>
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.pd9a8b80} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore16() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon16 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon12() {
  return (
    <div className="content-stretch flex flex-col h-[20.55px] items-start relative shrink-0 w-[16.01px] z-[1]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore16 />
    </div>
  );
}

function DivSidebarCollapseHeader1() {
  return (
    <div className="content-stretch flex isolate items-start justify-center mb-[-1px] py-[13px] relative shrink-0 w-full" data-name="div.sidebar-collapse-header">
      <DivListTitle1 />
      <IWiwIcon12 />
    </div>
  );
}

function H5ShowCursor() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-1px] relative shrink-0 w-full" data-name="h5.show-cursor">
      <div className="flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9b9b9b] text-[16.3px] w-full">
        <p className="css-4hzbpn leading-[19.5px]">Select None</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute inset-[6.31px_20.01%_5.31px_20.06%]" data-name="Frame">
      <div className="absolute inset-[-0.18%_-0.02%_-0.01%_-0.02%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9859 8.3855">
          <g id="Frame">
            <path clipRule="evenodd" d={svgPaths.p31b5c180} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function DivM26062Bec() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[19.99px]" data-name="div.m_26062bec">
      <div className="bg-[#ccc] relative rounded-[4px] shrink-0 size-[19.99px]" data-name="input#mantine-5935zso3k">
        <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Frame1 />
    </div>
  );
}

function DivMBf2D988C() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.m_bf2d988c">
      <DivM26062Bec />
    </div>
  );
}

function ButtonMantineFocusAuto2() {
  return (
    <div className="flex-[1_0_0] h-[22.01px] min-h-px min-w-px overflow-clip relative" data-name="button.mantine-focus-auto">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] left-0 not-italic text-[#333] text-[16px] top-[calc(50%-1.26px)] w-[76.528px]">
        <p className="css-4hzbpn leading-[22px]">No Job Site</p>
      </div>
    </div>
  );
}

function LiFilterableEntityItem() {
  return (
    <div className="absolute content-stretch flex gap-[7.99px] items-center left-[-8px] px-[8px] py-[4px] right-[-7.99px] rounded-[4px] top-0" data-name="li.filterable-entity-item">
      <DivMBf2D988C />
      <ButtonMantineFocusAuto2 />
    </div>
  );
}

function LiFilterableEntityItemMargin() {
  return (
    <div className="h-[29.98px] relative shrink-0 w-full" data-name="li.filterable-entity-item:margin">
      <LiFilterableEntityItem />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute inset-[6.3px_20.01%_5.32px_20.06%]" data-name="Frame">
      <div className="absolute inset-[-0.18%_-0.02%_-0.01%_-0.02%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9859 8.3855">
          <g id="Frame">
            <path clipRule="evenodd" d={svgPaths.p31b5c180} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function DivM26062Bec1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[19.99px]" data-name="div.m_26062bec">
      <div className="bg-[#ccc] relative rounded-[4px] shrink-0 size-[19.99px]" data-name="input#mantine-589547vzu">
        <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Frame2 />
    </div>
  );
}

function DivMBf2D988C1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.m_bf2d988c">
      <DivM26062Bec1 />
    </div>
  );
}

function ButtonMantineFocusAuto3() {
  return (
    <div className="h-[22.01px] overflow-clip relative shrink-0 w-[169.52px]" data-name="button.mantine-focus-auto">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] h-[22px] justify-center leading-[0] left-0 not-italic text-[#333] text-[16px] top-[calc(50%-1.26px)] w-[32.102px]">
        <p className="css-4hzbpn leading-[22px]">site1</p>
      </div>
    </div>
  );
}

function LiFilterableEntityItem1() {
  return (
    <div className="absolute content-stretch flex gap-[7.99px] items-center left-[-8px] px-[8px] py-[4px] right-[-7.99px] rounded-[4px] top-0" data-name="li.filterable-entity-item">
      <DivMBf2D988C1 />
      <ButtonMantineFocusAuto3 />
    </div>
  );
}

function LiFilterableEntityItemMargin1() {
  return (
    <div className="h-[29.98px] relative shrink-0 w-full" data-name="li.filterable-entity-item:margin">
      <LiFilterableEntityItem1 />
    </div>
  );
}

function UlItemsContainer() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-1px] pt-[8.99px] relative shrink-0 w-full" data-name="ul.items-container">
      <LiFilterableEntityItemMargin />
      <LiFilterableEntityItemMargin1 />
    </div>
  );
}

function H5ShowCursor1() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-1px] pt-[7.99px] relative shrink-0 w-full" data-name="h5.show-cursor">
      <div className="flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9b9b9b] text-[16.3px] w-full">
        <p className="css-4hzbpn leading-[19.5px]">+ Add Job site</p>
      </div>
    </div>
  );
}

function DivSidebarCollapse() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="div.sidebar-collapse">
      <DivSidebarCollapseHeader1 />
      <H5ShowCursor />
      <UlItemsContainer />
      <H5ShowCursor1 />
    </div>
  );
}

function DivCol3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative self-stretch" data-name="div.col">
      <DivSidebarCollapse />
    </div>
  );
}

function DivRow2() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap items-start justify-center relative w-full">
        <DivCol3 />
      </div>
    </div>
  );
}

function DivSidebarJobSites() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[20px] pt-[1.5px] relative shrink-0 w-full" data-name="div#sidebar-job-sites">
      <div aria-hidden="true" className="absolute border-[#ddd] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivRow2 />
    </div>
  );
}

function Icon17() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p9a74000} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore17() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon17 />
        </div>
      </div>
    </div>
  );
}

function IWiwIconMargin2() {
  return (
    <div className="absolute content-stretch flex flex-col h-[20.55px] items-start left-0 pr-[8px] top-[1.71px]" data-name="i.wiw-icon:margin">
      <SpanH2DRemoveBefore17 />
    </div>
  );
}

function DivListTitle2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[205.48px] z-[2]" data-name="div.list-title">
      <IWiwIconMargin2 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] h-[24px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[16px] top-[calc(50%-0.75px)] w-[30.834px]">
        <p className="css-4hzbpn leading-[24px]">User</p>
      </div>
    </div>
  );
}

function Icon18() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.pd9a8b80} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore18() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon18 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon13() {
  return (
    <div className="content-stretch flex flex-col h-[20.55px] items-start relative shrink-0 w-[16.01px] z-[1]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore18 />
    </div>
  );
}

function DivSidebarCollapseHeader2() {
  return (
    <div className="content-stretch flex isolate items-start justify-center mb-[-0.5px] py-[13px] relative shrink-0 w-full" data-name="div.sidebar-collapse-header">
      <DivListTitle2 />
      <IWiwIcon13 />
    </div>
  );
}

function DivSelectSingleValue() {
  return (
    <div className="h-[20.16px] overflow-clip relative shrink-0 w-full" data-name="div.Select__single-value">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] left-0 not-italic text-[#333] text-[13px] top-[9.75px] w-[14.079px]">
        <p className="css-4hzbpn leading-[20.15px]">All</p>
      </div>
    </div>
  );
}

function DivSelectSingleValueMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[7.98px] px-[2px] right-[7.98px] top-[5.98px]" data-name="div.Select__single-value:margin">
      <DivSelectSingleValue />
    </div>
  );
}

function DivSelectInputContainerMargin() {
  return <div className="absolute h-[28.14px] left-[7.98px] right-[7.98px] top-[1.98px]" data-name="div.Select__input-container:margin" />;
}

function DivSelectValueContainer() {
  return (
    <div className="flex-[1_0_0] h-[32.11px] min-h-px min-w-px relative z-[2]" data-name="div.Select__value-container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <DivSelectSingleValueMargin />
        <DivSelectInputContainerMargin />
      </div>
    </div>
  );
}

function SpanSelectIndicatorSeparatorAlignStretch() {
  return (
    <div className="content-stretch flex h-full items-start relative shrink-0" data-name="span.Select__indicator-separator:align-stretch">
      <div className="bg-[#ccc] h-full shrink-0 w-[0.98px]" data-name="span.Select__indicator-separator" />
    </div>
  );
}

function Icon19() {
  return (
    <div className="h-[11.986px] relative w-[8.36px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.36 11.9857">
        <g id="Icon">
          <path d={svgPaths.pe8f4a00} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore19() {
  return (
    <div className="content-stretch flex flex-col h-[20.13px] items-start pb-[5.13px] pt-[3px] relative shrink-0 w-[8.37px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon19 />
        </div>
      </div>
    </div>
  );
}

function DivSelectIndicator() {
  return (
    <div className="content-stretch flex items-start px-[12px] relative shrink-0" data-name="div.Select__indicator">
      <SpanH2DRemoveBefore19 />
    </div>
  );
}

function DivSelectIndicators() {
  return (
    <div className="content-stretch flex gap-[0.01px] h-[39.98px] items-center relative shrink-0" data-name="div.Select__indicators">
      <SpanSelectIndicatorSeparatorAlignStretch />
      <DivSelectIndicator />
    </div>
  );
}

function DivSelectIndicatorsAlignStretch() {
  return (
    <div className="h-[41.98px] relative shrink-0 z-[1]" data-name="div.Select__indicators:align-stretch">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-start py-px relative">
        <DivSelectIndicators />
      </div>
    </div>
  );
}

function DivSelectControl() {
  return (
    <div className="bg-white mb-[-0.5px] min-h-[36px] relative rounded-[4px] shrink-0 w-full" data-name="div.Select__control">
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="content-center flex flex-wrap isolate items-center justify-between min-h-[inherit] px-[1.5px] py-px relative w-full">
          <DivSelectValueContainer />
          <DivSelectIndicatorsAlignStretch />
        </div>
      </div>
    </div>
  );
}

function DivSidebarCollapse1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.5px] relative shrink-0 w-full" data-name="div.sidebar-collapse">
      <DivSidebarCollapseHeader2 />
      <DivSelectControl />
    </div>
  );
}

function DivCol4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative self-stretch" data-name="div.col">
      <DivSidebarCollapse1 />
    </div>
  );
}

function DivRow3() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap items-start justify-center relative w-full">
        <DivCol4 />
      </div>
    </div>
  );
}

function DivSidebarUserFilter() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[20px] pt-[1.5px] relative shrink-0 w-full" data-name="div#sidebar-user-filter">
      <div aria-hidden="true" className="absolute border-[#ddd] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivRow3 />
    </div>
  );
}

function Icon20() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p3f37f7c0} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore20() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon20 />
        </div>
      </div>
    </div>
  );
}

function IWiwIconMargin3() {
  return (
    <div className="absolute content-stretch flex flex-col h-[20.55px] items-start left-0 pr-[8px] top-[1.71px]" data-name="i.wiw-icon:margin">
      <SpanH2DRemoveBefore20 />
    </div>
  );
}

function DivListTitle3() {
  return (
    <div className="h-[24px] relative shrink-0 w-[205.48px] z-[2]" data-name="div.list-title">
      <IWiwIconMargin3 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] h-[24px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[16px] top-[calc(50%-0.75px)] w-[30.613px]">
        <p className="css-4hzbpn leading-[24px]">Tags</p>
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p38379800} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore21() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon21 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon14() {
  return (
    <div className="content-stretch flex flex-col h-[20.55px] items-start relative shrink-0 w-[16.01px] z-[1]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore21 />
    </div>
  );
}

function DivSidebarCollapseHeader3() {
  return (
    <div className="content-stretch flex isolate items-start justify-center py-[13px] relative shrink-0 w-full" data-name="div.sidebar-collapse-header">
      <DivListTitle3 />
      <IWiwIcon14 />
    </div>
  );
}

function DivCol5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative self-stretch" data-name="div.col">
      <DivSidebarCollapseHeader3 />
    </div>
  );
}

function DivRow4() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap items-start justify-center relative w-full">
        <DivCol5 />
      </div>
    </div>
  );
}

function DivSidebarTags() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[1.5px] relative shrink-0 w-full" data-name="div#sidebar-tags">
      <div aria-hidden="true" className="absolute border-[#ddd] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivRow4 />
    </div>
  );
}

function DivSidebarSection() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] right-0 top-[247.9px]" data-name="div.sidebar-section">
      <DivRow1 />
      <DivSidebarJobSites />
      <DivSidebarUserFilter />
      <DivSidebarTags />
    </div>
  );
}

function H4SidebarSectionHeader1() {
  return (
    <div className="absolute bg-[#f3f5f7] content-stretch flex h-[39.98px] items-center left-0 pb-[12.38px] pl-[24px] pt-[10.6px] right-0 top-[650.14px]" data-name="h4.sidebar-section-header">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[14px]">
        <p className="css-ew64yg leading-[16.8px]">More tools</p>
      </div>
    </div>
  );
}

function Icon22() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p5dd3d00} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore22() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon22 />
        </div>
      </div>
    </div>
  );
}

function IWiwIconMargin4() {
  return (
    <div className="absolute content-stretch flex flex-col h-[20.55px] items-start left-0 pr-[8px] top-[3.46px]" data-name="i.wiw-icon:margin">
      <SpanH2DRemoveBefore22 />
    </div>
  );
}

function DivReactToggleTrackCheck() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col h-[17.48px] items-start left-[7.99px] opacity-0 top-[calc(50%+0.74px)] w-[13.99px]" data-name="div.react-toggle-track-check">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white">
        <p className="css-ew64yg leading-[0px]">ON</p>
      </div>
    </div>
  );
}

function DivReactToggleTrackX() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col h-[17.48px] items-start right-[15px] top-[calc(50%+0.74px)] w-[9.98px]" data-name="div.react-toggle-track-x">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px]">
        <p className="css-ew64yg leading-[0px]">OFF</p>
      </div>
    </div>
  );
}

function DivReactToggle() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="div.react-toggle">
      <div className="bg-white h-[24px] relative rounded-[30px] shrink-0 w-[49.99px]" data-name="div.react-toggle-track">
        <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[30px]" />
      </div>
      <DivReactToggleTrackCheck />
      <DivReactToggleTrackX />
      <div className="absolute bg-[#fafafa] left-0 rounded-[12px] size-[24px] top-0" data-name="div.react-toggle-thumb">
        <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[12px]" />
      </div>
    </div>
  );
}

function DivForecastToggleSwitch() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[3.52px] relative shrink-0" data-name="div#forecast-toggle-switch">
      <DivReactToggle />
    </div>
  );
}

function DivForecastToggleSwitchMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start min-w-[48.97999954223633px] pl-[55.359px] right-0 top-0 w-[104.339px]" data-name="div#forecast-toggle-switch:margin">
      <DivForecastToggleSwitch />
    </div>
  );
}

function DivListTitle4() {
  return (
    <div className="h-[27.52px] relative shrink-0 w-full" data-name="div.list-title">
      <IWiwIconMargin4 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] h-[24px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[16px] top-[calc(50%-0.76px)] w-[93.484px]">
        <p className="css-4hzbpn leading-[24px]">Forecast tools</p>
      </div>
      <DivForecastToggleSwitchMargin />
    </div>
  );
}

function DivCol6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px pb-[12.97px] pt-[12.99px] relative self-stretch" data-name="div.col">
      <DivListTitle4 />
    </div>
  );
}

function DivRow5() {
  return (
    <div className="content-stretch flex flex-wrap items-start justify-center relative shrink-0 w-full" data-name="div.row">
      <DivCol6 />
    </div>
  );
}

function Icon23() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p3bce8780} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore23() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon23 />
        </div>
      </div>
    </div>
  );
}

function IWiwIconMargin5() {
  return (
    <div className="absolute content-stretch flex flex-col h-[20.55px] items-start left-0 pr-[8px] top-[1.71px]" data-name="i.wiw-icon:margin">
      <SpanH2DRemoveBefore23 />
    </div>
  );
}

function DivListTitle5() {
  return (
    <div className="h-[24px] relative shrink-0 w-[205.48px] z-[2]" data-name="div.list-title">
      <IWiwIconMargin5 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] h-[24px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[16px] top-[calc(50%-0.75px)] w-[103.229px]">
        <p className="css-4hzbpn leading-[24px]">Display options</p>
      </div>
    </div>
  );
}

function Icon24() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.pd9a8b80} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore24() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon24 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon15() {
  return (
    <div className="content-stretch flex flex-col h-[20.55px] items-start relative shrink-0 w-[16.01px] z-[1]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore24 />
    </div>
  );
}

function DivSidebarCollapseHeader4() {
  return (
    <div className="absolute content-stretch flex isolate items-start justify-center left-0 py-[13px] right-0 top-0" data-name="div.sidebar-collapse-header">
      <DivListTitle5 />
      <IWiwIcon15 />
    </div>
  );
}

function DivFormGroup() {
  return (
    <div className="h-[22.99px] min-h-[19.5px] overflow-clip relative shrink-0 w-full" data-name="div.form-group">
      <div className="absolute bg-white border border-[#ddd] border-solid left-0 rounded-[2px] size-[15.98px] top-[1.74px]" data-name="::before" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[20px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[14px] top-[9px] w-[146.093px]">
        <p className="css-4hzbpn leading-[20px]">Hide Unscheduled Users</p>
      </div>
    </div>
  );
}

function LiListGroupItem() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-0 right-0 top-[49.96px]" data-name="li.list-group-item">
      <DivFormGroup />
    </div>
  );
}

function Image() {
  return (
    <div className="relative shrink-0 size-[7.99px]" data-name="image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.99 7.99">
        <g clipPath="url(#clip0_8041_1532)" id="image">
          <path d={svgPaths.p3bd73080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_8041_1532">
            <rect fill="white" height="7.99" width="7.99" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ImageFill() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip p-[3.995px] relative shrink-0 size-[15.98px]" data-name="image fill">
      <Image />
    </div>
  );
}

function After() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 size-[15.98px] top-[1.73px]" data-name="::after">
      <ImageFill />
    </div>
  );
}

function DivFormGroup1() {
  return (
    <div className="h-[22.99px] min-h-[19.5px] overflow-clip relative shrink-0 w-full" data-name="div.form-group">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[20px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[14px] top-[9px] w-[113.886px]">
        <p className="css-4hzbpn leading-[20px]">Hide Filtered Users</p>
      </div>
      <div className="absolute bg-[#2a8712] border border-[#2a8712] border-solid left-0 rounded-[2px] size-[15.98px] top-[1.73px]" data-name="::before" />
      <After />
    </div>
  );
}

function LiListGroupItem1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-0 right-0 top-[72.96px]" data-name="li.list-group-item">
      <DivFormGroup1 />
    </div>
  );
}

function DivFormGroup2() {
  return (
    <div className="h-[22.99px] min-h-[19.5px] overflow-clip relative shrink-0 w-full" data-name="div.form-group">
      <div className="absolute bg-white border border-[#ddd] border-solid left-0 rounded-[2px] size-[15.98px] top-[1.73px]" data-name="::before" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[20px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[14px] top-[9px] w-[174.315px]">
        <p className="css-4hzbpn leading-[20px]">Highlight Unconfirmed Shifts</p>
      </div>
    </div>
  );
}

function LiListGroupItem2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-0 right-0 top-[95.95px]" data-name="li.list-group-item">
      <DivFormGroup2 />
    </div>
  );
}

function DivSelectSingleValue1() {
  return (
    <div className="h-[20.16px] overflow-clip relative shrink-0 w-[165.16px]" data-name="div.Select__single-value">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] h-[21px] justify-center leading-[0] left-0 not-italic text-[#333] text-[13px] top-[9.75px] w-[25.29px]">
        <p className="css-4hzbpn leading-[20.15px]">Shift</p>
      </div>
    </div>
  );
}

function DivSelectValueContainer1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative z-[2]" data-name="div.Select__value-container">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[8px] py-[2px] relative w-full">
          <DivSelectSingleValue1 />
        </div>
      </div>
    </div>
  );
}

function SpanSelectIndicatorSeparatorAlignStretch1() {
  return (
    <div className="content-stretch flex h-full items-start relative shrink-0" data-name="span.Select__indicator-separator:align-stretch">
      <div className="bg-[#ccc] h-full shrink-0 w-[0.98px]" data-name="span.Select__indicator-separator" />
    </div>
  );
}

function Icon25() {
  return (
    <div className="h-[11.986px] relative w-[8.36px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.36 11.9857">
        <g id="Icon">
          <path d={svgPaths.pe8f4a00} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore25() {
  return (
    <div className="content-stretch flex flex-col h-[20.13px] items-start pb-[5.13px] pt-[3px] relative shrink-0 w-[8.37px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon25 />
        </div>
      </div>
    </div>
  );
}

function DivSelectIndicator1() {
  return (
    <div className="content-stretch flex items-start px-[12px] relative shrink-0" data-name="div.Select__indicator">
      <SpanH2DRemoveBefore25 />
    </div>
  );
}

function DivSelectIndicators1() {
  return (
    <div className="content-stretch flex gap-[0.01px] h-[39.98px] items-center relative shrink-0" data-name="div.Select__indicators">
      <SpanSelectIndicatorSeparatorAlignStretch1 />
      <DivSelectIndicator1 />
    </div>
  );
}

function DivSelectIndicatorsAlignStretch1() {
  return (
    <div className="h-[41.98px] relative shrink-0 z-[1]" data-name="div.Select__indicators:align-stretch">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-start py-px relative">
        <DivSelectIndicators1 />
      </div>
    </div>
  );
}

function DivSelectControl1() {
  return (
    <div className="absolute bg-white content-center flex flex-wrap isolate items-center justify-between left-0 min-h-[36px] px-[1.5px] py-px right-0 rounded-[4px] top-[25.99px]" data-name="div.Select__control">
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <DivSelectValueContainer1 />
      <DivSelectIndicatorsAlignStretch1 />
    </div>
  );
}

function LiListGroupItem3() {
  return (
    <div className="absolute bg-white h-[69.47px] left-0 right-0 top-[126.93px]" data-name="li.list-group-item">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[14px] justify-center leading-[0] left-[0.98px] not-italic text-[#333] text-[14px] top-[10.5px] w-[119.044px]">
        <p className="css-4hzbpn leading-[14px]">View Shift Colors By</p>
      </div>
      <DivSelectControl1 />
    </div>
  );
}

function DivSidebarCollapse2() {
  return (
    <div className="h-[196.41px] relative shrink-0 w-full" data-name="div.sidebar-collapse">
      <DivSidebarCollapseHeader4 />
      <LiListGroupItem />
      <LiListGroupItem1 />
      <LiListGroupItem2 />
      <LiListGroupItem3 />
    </div>
  );
}

function DivCol7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative self-stretch" data-name="div.col">
      <DivSidebarCollapse2 />
    </div>
  );
}

function DivRow6() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap items-start justify-center relative w-full">
        <DivCol7 />
      </div>
    </div>
  );
}

function DivViewOptionsContainer() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[20px] pt-[1.5px] relative shrink-0 w-full" data-name="div#view-options-container">
      <div aria-hidden="true" className="absolute border-[#ddd] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivRow6 />
    </div>
  );
}

function Icon26() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p3da65600} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore26() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon26 />
        </div>
      </div>
    </div>
  );
}

function IWiwIconMargin6() {
  return (
    <div className="absolute content-stretch flex flex-col h-[20.55px] items-start left-0 pr-[8px] top-[1.71px]" data-name="i.wiw-icon:margin">
      <SpanH2DRemoveBefore26 />
    </div>
  );
}

function DivListTitle6() {
  return (
    <div className="h-[24px] relative shrink-0 w-[205.48px] z-[2]" data-name="div.list-title">
      <IWiwIconMargin6 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] h-[24px] justify-center leading-[0] left-[24px] not-italic text-[#333] text-[16px] top-[calc(50%-0.75px)] w-[60.013px]">
        <p className="css-4hzbpn leading-[24px]">Task lists</p>
      </div>
    </div>
  );
}

function Icon27() {
  return (
    <div className="h-[16.5px] relative w-[16.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.01 16.5">
        <g id="Icon">
          <path d={svgPaths.p38379800} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore27() {
  return (
    <div className="content-stretch flex items-start pb-[0.98px] relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon27 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon16() {
  return (
    <div className="content-stretch flex flex-col h-[20.55px] items-start relative shrink-0 w-[16.01px] z-[1]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore27 />
    </div>
  );
}

function DivSidebarCollapseHeader5() {
  return (
    <div className="content-stretch flex isolate items-start justify-center py-[13px] relative shrink-0 w-full" data-name="div.sidebar-collapse-header">
      <DivListTitle6 />
      <IWiwIcon16 />
    </div>
  );
}

function DivCol8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative self-stretch" data-name="div.col">
      <DivSidebarCollapseHeader5 />
    </div>
  );
}

function DivRow7() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap items-start justify-center relative w-full">
        <DivCol8 />
      </div>
    </div>
  );
}

function DivSidebarTasks() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[1.5px] relative shrink-0 w-full" data-name="div#sidebar-tasks">
      <div aria-hidden="true" className="absolute border-[#ddd] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivRow7 />
    </div>
  );
}

function DivSidebarSection1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] right-0 top-[690.12px]" data-name="div.sidebar-section">
      <DivRow5 />
      <DivViewOptionsContainer />
      <DivSidebarTasks />
    </div>
  );
}

function DivScheduleSidebar() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-[250px] relative w-[269.48px]" data-name="div.schedule-sidebar">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-auto relative size-full">
        <DivSidebarOnboardingBox />
        <H4SidebarSectionHeader />
        <DivSidebarSection />
        <H4SidebarSectionHeader1 />
        <DivSidebarSection1 />
      </div>
    </div>
  );
}

function DivDPrintNone() {
  return (
    <div className="h-[1040.48px] relative rounded-br-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="div.d-print-none">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip pr-[1.5px] py-[1.5px] relative rounded-[inherit] size-full">
        <DivScheduleSidebar />
      </div>
      <div aria-hidden="true" className="absolute border-[#ddd] border-b-[1.5px] border-r-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none rounded-br-[8px] rounded-tr-[8px]" />
    </div>
  );
}

function Icon28() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.4904">
        <g id="Icon">
          <path d={svgPaths.p357b3280} fill="var(--fill-0, #6B7280)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon28 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon17() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[15.98px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore28 />
    </div>
  );
}

function DivButtonContents12() {
  return (
    <div className="relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative">
        <IWiwIcon17 />
      </div>
    </div>
  );
}

function ButtonBtn8() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center p-[1.5px] right-[-12px] rounded-[12px] size-[24px] top-[11px]" data-name="button.btn">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <DivButtonContents12 />
    </div>
  );
}

function DivSidebarParent() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative shrink-0 w-[270.98px]" data-name="div.sidebar-parent">
      <DivDPrintNone />
      <ButtonBtn8 />
    </div>
  );
}

function DivSidebarGrandParent() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0 z-[2]" data-name="div.sidebar-grand-parent">
      <DivSidebarParent />
    </div>
  );
}

function DivSelectSingleValue2() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="div.Select__single-value">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[12px] uppercase">
        <p className="css-ew64yg leading-[18px]">Custom</p>
      </div>
    </div>
  );
}

function DivSelectValueContainer2() {
  return (
    <div className="content-stretch flex flex-col items-center overflow-clip pb-[3.05px] pl-[9.99px] pr-[1.99px] pt-[3.04px] relative shrink-0 z-[2]" data-name="div.Select__value-container">
      <DivSelectSingleValue2 />
    </div>
  );
}

function Icon29() {
  return (
    <div className="h-[13.5px] relative w-[13.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.01 13.5">
        <g id="Icon">
          <path d={svgPaths.p21056c80} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore29() {
  return (
    <div className="content-stretch flex flex-col h-[15.49px] items-start relative shrink-0 w-[12.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon29 />
        </div>
      </div>
    </div>
  );
}

function Span4() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[1.01px] relative self-stretch shrink-0" data-name="span">
      <SpanH2DRemoveBefore29 />
    </div>
  );
}

function DivSelectIndicator2() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex items-start left-[0.98px] top-[calc(50%-0.76px)]" data-name="div.Select__indicator">
      <Span4 />
    </div>
  );
}

function DivSelectIndicators2() {
  return (
    <div className="h-full relative shrink-0 w-[14.98px]" data-name="div.Select__indicators">
      <div className="absolute bg-[#eee] bottom-0 left-0 top-0 w-[0.98px]" data-name="span.Select__indicator-separator" />
      <DivSelectIndicator2 />
    </div>
  );
}

function DivSelectIndicatorsAlignStretch2() {
  return (
    <div className="content-stretch flex h-full items-start relative shrink-0 z-[1]" data-name="div.Select__indicators:align-stretch">
      <DivSelectIndicators2 />
    </div>
  );
}

function DivSelectControl2() {
  return (
    <div className="content-center flex flex-wrap gap-0 isolate items-center max-h-[30px] min-h-px relative rounded-[4px] shrink-0 w-full" data-name="div.Select__control">
      <DivSelectValueContainer2 />
      <div className="flex flex-row items-center self-stretch">
        <DivSelectIndicatorsAlignStretch2 />
      </div>
    </div>
  );
}

function DivCol9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[120px] min-h-px min-w-px relative" data-name="div.col">
      <DivSelectControl2 />
    </div>
  );
}

function Icon30() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.4904">
        <g id="Icon">
          <path d={svgPaths.p10a90900} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 size-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon30 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon18() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[13.99px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore30 />
    </div>
  );
}

function DivButtonContents13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.button-contents">
      <IWiwIcon18 />
    </div>
  );
}

function ReorderUsers() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Reorder users">
      <DivButtonContents13 />
    </div>
  );
}

function DivRow8() {
  return (
    <div className="content-center flex flex-[1_0_0] flex-wrap items-center justify-between min-h-px min-w-px relative w-full" data-name="div.row">
      <DivCol9 />
      <ReorderUsers />
    </div>
  );
}

function DivUserInfo() {
  return (
    <div className="h-[30px] max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div.user-info">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] pr-[10px] relative size-full">
        <DivRow8 />
      </div>
    </div>
  );
}

function DivColAuto() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[320.7900085449219px] relative self-stretch shrink-0" data-name="div.col-auto">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] uppercase">
        <p className="css-ew64yg leading-[30px]">Sun 25</p>
      </div>
    </div>
  );
}

function Icon31() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <div className="absolute inset-[0_0_-0.1%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.5035">
          <g id="Icon">
            <path d={svgPaths.p4a51480} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore31() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon31 />
        </div>
      </div>
    </div>
  );
}

function SpanTaskListIcon() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[5.01px] pb-[10.01px] pt-[6px] top-0" data-name="span.task-list-icon">
      <SpanH2DRemoveBefore31 />
    </div>
  );
}

function SpanTaskListIconMargin() {
  return (
    <div className="h-[28px] mr-[-0.028px] relative shrink-0 w-[24.028px]" data-name="span.task-list-icon:margin">
      <SpanTaskListIcon />
    </div>
  );
}

function Icon32() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <div className="absolute inset-[-0.02%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5023">
          <g id="Icon">
            <path d={svgPaths.p317b5c00} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore32() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.02px)] top-[7.5px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon32 />
        </div>
      </div>
    </div>
  );
}

function Icon33() {
  return (
    <div className="h-[6px] relative w-[4.73px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.73 6">
        <g id="Icon">
          <path d={svgPaths.p146658f0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore33() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.39px)] top-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon33 />
        </div>
      </div>
    </div>
  );
}

function SpanAnnotationIcon() {
  return (
    <div className="h-[30px] relative shrink-0 w-[13.99px]" data-name="span.annotation-icon">
      <SpanH2DRemoveBefore32 />
      <SpanH2DRemoveBefore33 />
    </div>
  );
}

function SpanAnnotationIconMargin() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.028px] pl-[5.008px] relative shrink-0 w-[18.998px]" data-name="span.annotation-icon:margin">
      <SpanAnnotationIcon />
    </div>
  );
}

function DivColAuto1() {
  return (
    <div className="content-stretch flex items-center max-w-[320.7900085449219px] pr-[0.028px] relative self-stretch shrink-0" data-name="div.col-auto">
      <SpanTaskListIconMargin />
      <SpanAnnotationIconMargin />
    </div>
  );
}

function DivHeaderCell20260125Date() {
  return (
    <div className="relative shrink-0 w-[320.79px]" data-name="div#header-cell-2026-01-25-date">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pr-[0.01px] relative w-full">
        <DivColAuto />
        <DivColAuto1 />
      </div>
    </div>
  );
}

function DivDialogMantineUxmorj65DTarget() {
  return (
    <div className="h-[30px] relative shrink-0 w-[340.29px]" data-name="div dialog#mantine-uxmorj65d-target">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[10.508px] pr-[9.008px] relative size-full">
        <DivHeaderCell20260125Date />
      </div>
    </div>
  );
}

function DivColAuto2() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[320.80999755859375px] relative self-stretch shrink-0" data-name="div.col-auto">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] uppercase">
        <p className="css-ew64yg leading-[30px]">Mon 26</p>
      </div>
    </div>
  );
}

function Icon34() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <div className="absolute inset-[0_0_-0.1%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.5035">
          <g id="Icon">
            <path d={svgPaths.p4a51480} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore34() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon34 />
        </div>
      </div>
    </div>
  );
}

function SpanTaskListIcon1() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[5.01px] pb-[10.01px] pt-[6px] top-0" data-name="span.task-list-icon">
      <SpanH2DRemoveBefore34 />
    </div>
  );
}

function SpanTaskListIconMargin1() {
  return (
    <div className="h-[28px] mr-[-0.028px] relative shrink-0 w-[24.028px]" data-name="span.task-list-icon:margin">
      <SpanTaskListIcon1 />
    </div>
  );
}

function Icon35() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <div className="absolute inset-[-0.02%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5023">
          <g id="Icon">
            <path d={svgPaths.p317b5c00} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore35() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.02px)] top-[7.5px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon35 />
        </div>
      </div>
    </div>
  );
}

function Icon36() {
  return (
    <div className="h-[6px] relative w-[4.73px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.73 6">
        <g id="Icon">
          <path d={svgPaths.p146658f0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore36() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.39px)] top-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon36 />
        </div>
      </div>
    </div>
  );
}

function SpanAnnotationIcon1() {
  return (
    <div className="h-[30px] relative shrink-0 w-[13.99px]" data-name="span.annotation-icon">
      <SpanH2DRemoveBefore35 />
      <SpanH2DRemoveBefore36 />
    </div>
  );
}

function SpanAnnotationIconMargin1() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.028px] pl-[5.008px] relative shrink-0 w-[18.998px]" data-name="span.annotation-icon:margin">
      <SpanAnnotationIcon1 />
    </div>
  );
}

function DivColAuto3() {
  return (
    <div className="content-stretch flex items-center max-w-[320.80999755859375px] pr-[0.028px] relative self-stretch shrink-0" data-name="div.col-auto">
      <SpanTaskListIconMargin1 />
      <SpanAnnotationIconMargin1 />
    </div>
  );
}

function DivHeaderCell20260126Date() {
  return (
    <div className="relative shrink-0 w-[320.81px]" data-name="div#header-cell-2026-01-26-date">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative w-full">
        <DivColAuto2 />
        <DivColAuto3 />
      </div>
    </div>
  );
}

function DivDialogMantineAzaw27P6ITarget() {
  return (
    <div className="h-[30px] relative shrink-0 w-[340.31px]" data-name="div dialog#mantine-azaw27p6i-target">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[10.508px] pr-[9.008px] relative size-full">
        <DivHeaderCell20260126Date />
      </div>
    </div>
  );
}

function DivColAuto4() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[320.7900085449219px] relative self-stretch shrink-0" data-name="div.col-auto">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] uppercase">
        <p className="css-ew64yg leading-[30px]">Tue 27</p>
      </div>
    </div>
  );
}

function Icon37() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <div className="absolute inset-[0_0_-0.1%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.5035">
          <g id="Icon">
            <path d={svgPaths.p4a51480} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore37() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon37 />
        </div>
      </div>
    </div>
  );
}

function SpanTaskListIcon2() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[5.01px] pb-[10.01px] pt-[6px] top-0" data-name="span.task-list-icon">
      <SpanH2DRemoveBefore37 />
    </div>
  );
}

function SpanTaskListIconMargin2() {
  return (
    <div className="h-[28px] mr-[-0.028px] relative shrink-0 w-[24.028px]" data-name="span.task-list-icon:margin">
      <SpanTaskListIcon2 />
    </div>
  );
}

function Icon38() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <div className="absolute inset-[-0.02%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5023">
          <g id="Icon">
            <path d={svgPaths.p317b5c00} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore38() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.02px)] top-[7.5px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon38 />
        </div>
      </div>
    </div>
  );
}

function Icon39() {
  return (
    <div className="h-[6px] relative w-[4.73px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.73 6">
        <g id="Icon">
          <path d={svgPaths.p146658f0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore39() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.39px)] top-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon39 />
        </div>
      </div>
    </div>
  );
}

function SpanAnnotationIcon2() {
  return (
    <div className="h-[30px] relative shrink-0 w-[13.99px]" data-name="span.annotation-icon">
      <SpanH2DRemoveBefore38 />
      <SpanH2DRemoveBefore39 />
    </div>
  );
}

function SpanAnnotationIconMargin2() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.028px] pl-[5.008px] relative shrink-0 w-[18.998px]" data-name="span.annotation-icon:margin">
      <SpanAnnotationIcon2 />
    </div>
  );
}

function DivColAuto5() {
  return (
    <div className="content-stretch flex items-center max-w-[320.7900085449219px] pr-[0.028px] relative self-stretch shrink-0" data-name="div.col-auto">
      <SpanTaskListIconMargin2 />
      <SpanAnnotationIconMargin2 />
    </div>
  );
}

function DivHeaderCell20260127Date() {
  return (
    <div className="relative shrink-0 w-[320.79px]" data-name="div#header-cell-2026-01-27-date">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pr-[0.01px] relative w-full">
        <DivColAuto4 />
        <DivColAuto5 />
      </div>
    </div>
  );
}

function DivDialogMantineAf9U9ZcilTarget() {
  return (
    <div className="h-[30px] relative shrink-0 w-[340.29px]" data-name="div dialog#mantine-af9u9zcil-target">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[10.508px] pr-[9.008px] relative size-full">
        <DivHeaderCell20260127Date />
      </div>
    </div>
  );
}

function DivColAuto6() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[320.80999755859375px] relative self-stretch shrink-0" data-name="div.col-auto">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] uppercase">
        <p className="css-ew64yg leading-[30px]">Wed 28</p>
      </div>
    </div>
  );
}

function Icon40() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <div className="absolute inset-[0_0_-0.1%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5132">
          <g id="Icon">
            <path d={svgPaths.p19f6c880} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore40() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon40 />
        </div>
      </div>
    </div>
  );
}

function SpanTaskListIcon3() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[5.01px] pb-[10.01px] pt-[6px] top-0" data-name="span.task-list-icon">
      <SpanH2DRemoveBefore40 />
    </div>
  );
}

function SpanTaskListIconMargin3() {
  return (
    <div className="h-[28px] mr-[-0.028px] relative shrink-0 w-[24.028px]" data-name="span.task-list-icon:margin">
      <SpanTaskListIcon3 />
    </div>
  );
}

function Icon41() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <div className="absolute inset-[-0.02%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.4927">
          <g id="Icon">
            <path d={svgPaths.p854f300} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore41() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.01px)] top-[7.5px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon41 />
        </div>
      </div>
    </div>
  );
}

function Icon42() {
  return (
    <div className="h-[6.013px] relative w-[4.74px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.74 6.01268">
        <g id="Icon">
          <path d={svgPaths.p1c81dcc0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore42() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.39px)] top-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon42 />
        </div>
      </div>
    </div>
  );
}

function SpanAnnotationIcon3() {
  return (
    <div className="h-[30px] relative shrink-0 w-[13.99px]" data-name="span.annotation-icon">
      <SpanH2DRemoveBefore41 />
      <SpanH2DRemoveBefore42 />
    </div>
  );
}

function SpanAnnotationIconMargin3() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.028px] pl-[5.008px] relative shrink-0 w-[18.998px]" data-name="span.annotation-icon:margin">
      <SpanAnnotationIcon3 />
    </div>
  );
}

function DivColAuto7() {
  return (
    <div className="content-stretch flex items-center max-w-[320.80999755859375px] pr-[0.028px] relative self-stretch shrink-0" data-name="div.col-auto">
      <SpanTaskListIconMargin3 />
      <SpanAnnotationIconMargin3 />
    </div>
  );
}

function DivHeaderCell20260128Date() {
  return (
    <div className="relative shrink-0 w-[320.81px]" data-name="div#header-cell-2026-01-28-date">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pr-[0.01px] relative w-full">
        <DivColAuto6 />
        <DivColAuto7 />
      </div>
    </div>
  );
}

function DivDialogMantine661Os7Fn1Target() {
  return (
    <div className="h-[30px] relative shrink-0 w-[340.31px]" data-name="div dialog#mantine-661os7fn1-target">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[10.508px] pr-[9.008px] relative size-full">
        <DivHeaderCell20260128Date />
      </div>
    </div>
  );
}

function DivColAuto8() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[320.7900085449219px] relative self-stretch shrink-0" data-name="div.col-auto">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] uppercase">
        <p className="css-ew64yg leading-[30px]">Thu 29</p>
      </div>
    </div>
  );
}

function Icon43() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <div className="absolute inset-[0_0_-0.1%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.5035">
          <g id="Icon">
            <path d={svgPaths.p4a51480} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore43() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon43 />
        </div>
      </div>
    </div>
  );
}

function SpanTaskListIcon4() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[5.01px] pb-[10.01px] pt-[6px] top-0" data-name="span.task-list-icon">
      <SpanH2DRemoveBefore43 />
    </div>
  );
}

function SpanTaskListIconMargin4() {
  return (
    <div className="h-[28px] mr-[-0.028px] relative shrink-0 w-[24.028px]" data-name="span.task-list-icon:margin">
      <SpanTaskListIcon4 />
    </div>
  );
}

function Icon44() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <div className="absolute inset-[-0.02%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.4927">
          <g id="Icon">
            <path d={svgPaths.p854f300} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore44() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.01px)] top-[7.5px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon44 />
        </div>
      </div>
    </div>
  );
}

function Icon45() {
  return (
    <div className="h-[6.013px] relative w-[4.74px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.74 6.01268">
        <g id="Icon">
          <path d={svgPaths.p1c81dcc0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore45() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.39px)] top-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon45 />
        </div>
      </div>
    </div>
  );
}

function SpanAnnotationIcon4() {
  return (
    <div className="h-[30px] relative shrink-0 w-[13.99px]" data-name="span.annotation-icon">
      <SpanH2DRemoveBefore44 />
      <SpanH2DRemoveBefore45 />
    </div>
  );
}

function SpanAnnotationIconMargin4() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.028px] pl-[5.008px] relative shrink-0 w-[18.998px]" data-name="span.annotation-icon:margin">
      <SpanAnnotationIcon4 />
    </div>
  );
}

function DivColAuto9() {
  return (
    <div className="content-stretch flex items-center max-w-[320.7900085449219px] pr-[0.028px] relative self-stretch shrink-0" data-name="div.col-auto">
      <SpanTaskListIconMargin4 />
      <SpanAnnotationIconMargin4 />
    </div>
  );
}

function DivHeaderCell20260129Date() {
  return (
    <div className="relative shrink-0 w-[320.79px]" data-name="div#header-cell-2026-01-29-date">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pr-[0.01px] relative w-full">
        <DivColAuto8 />
        <DivColAuto9 />
      </div>
    </div>
  );
}

function DivDialogMantineJcwjzyujhTarget() {
  return (
    <div className="h-[30px] relative shrink-0 w-[340.29px]" data-name="div dialog#mantine-jcwjzyujh-target">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[10.508px] pr-[9.008px] relative size-full">
        <DivHeaderCell20260129Date />
      </div>
    </div>
  );
}

function DivColAuto10() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[320.7900085449219px] relative self-stretch shrink-0" data-name="div.col-auto">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] uppercase">
        <p className="css-ew64yg leading-[30px]">Fri 30</p>
      </div>
    </div>
  );
}

function Icon46() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <div className="absolute inset-[0_0_-0.1%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.5035">
          <g id="Icon">
            <path d={svgPaths.p4a51480} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore46() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon46 />
        </div>
      </div>
    </div>
  );
}

function SpanTaskListIcon5() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[5.01px] pb-[10.01px] pt-[6px] top-0" data-name="span.task-list-icon">
      <SpanH2DRemoveBefore46 />
    </div>
  );
}

function SpanTaskListIconMargin5() {
  return (
    <div className="h-[28px] mr-[-0.028px] relative shrink-0 w-[24.028px]" data-name="span.task-list-icon:margin">
      <SpanTaskListIcon5 />
    </div>
  );
}

function Icon47() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <div className="absolute inset-[-0.02%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5023">
          <g id="Icon">
            <path d={svgPaths.p317b5c00} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore47() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.02px)] top-[7.5px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon47 />
        </div>
      </div>
    </div>
  );
}

function Icon48() {
  return (
    <div className="h-[6px] relative w-[4.73px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.73 6">
        <g id="Icon">
          <path d={svgPaths.p146658f0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore48() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.39px)] top-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon48 />
        </div>
      </div>
    </div>
  );
}

function SpanAnnotationIcon5() {
  return (
    <div className="h-[30px] relative shrink-0 w-[13.99px]" data-name="span.annotation-icon">
      <SpanH2DRemoveBefore47 />
      <SpanH2DRemoveBefore48 />
    </div>
  );
}

function SpanAnnotationIconMargin5() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.028px] pl-[5.008px] relative shrink-0 w-[18.998px]" data-name="span.annotation-icon:margin">
      <SpanAnnotationIcon5 />
    </div>
  );
}

function DivColAuto11() {
  return (
    <div className="content-stretch flex items-center max-w-[320.7900085449219px] pr-[0.028px] relative self-stretch shrink-0" data-name="div.col-auto">
      <SpanTaskListIconMargin5 />
      <SpanAnnotationIconMargin5 />
    </div>
  );
}

function DivHeaderCell20260130Date() {
  return (
    <div className="relative shrink-0 w-[320.79px]" data-name="div#header-cell-2026-01-30-date">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pr-[0.01px] relative w-full">
        <DivColAuto10 />
        <DivColAuto11 />
      </div>
    </div>
  );
}

function DivDialogMantineI0Z9Pfe85Target() {
  return (
    <div className="h-[30px] relative shrink-0 w-[340.29px]" data-name="div dialog#mantine-i0z9pfe85-target">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[10.508px] pr-[9.008px] relative size-full">
        <DivHeaderCell20260130Date />
      </div>
    </div>
  );
}

function DivColAuto12() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[320.7900085449219px] relative self-stretch shrink-0" data-name="div.col-auto">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] uppercase">
        <p className="css-ew64yg leading-[30px]">Sat 31</p>
      </div>
    </div>
  );
}

function Icon49() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <div className="absolute inset-[0_0_-0.1%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.5035">
          <g id="Icon">
            <path d={svgPaths.p4a51480} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore49() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon49 />
        </div>
      </div>
    </div>
  );
}

function SpanTaskListIcon6() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[5.01px] pb-[10.01px] pt-[6px] top-0" data-name="span.task-list-icon">
      <SpanH2DRemoveBefore49 />
    </div>
  );
}

function SpanTaskListIconMargin6() {
  return (
    <div className="h-[28px] mr-[-0.028px] relative shrink-0 w-[24.028px]" data-name="span.task-list-icon:margin">
      <SpanTaskListIcon6 />
    </div>
  );
}

function Icon50() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <div className="absolute inset-[-0.02%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5023">
          <g id="Icon">
            <path d={svgPaths.p317b5c00} fill="var(--fill-0, #CCCCCC)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore50() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.02px)] top-[7.5px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon50 />
        </div>
      </div>
    </div>
  );
}

function Icon51() {
  return (
    <div className="h-[6px] relative w-[4.73px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.73 6">
        <g id="Icon">
          <path d={svgPaths.p146658f0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore51() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+0.39px)] top-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon51 />
        </div>
      </div>
    </div>
  );
}

function SpanAnnotationIcon6() {
  return (
    <div className="h-[30px] relative shrink-0 w-[13.99px]" data-name="span.annotation-icon">
      <SpanH2DRemoveBefore50 />
      <SpanH2DRemoveBefore51 />
    </div>
  );
}

function SpanAnnotationIconMargin6() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.028px] pl-[5.008px] relative shrink-0 w-[18.998px]" data-name="span.annotation-icon:margin">
      <SpanAnnotationIcon6 />
    </div>
  );
}

function DivColAuto13() {
  return (
    <div className="content-stretch flex items-center max-w-[320.7900085449219px] pr-[0.028px] relative self-stretch shrink-0" data-name="div.col-auto">
      <SpanTaskListIconMargin6 />
      <SpanAnnotationIconMargin6 />
    </div>
  );
}

function DivHeaderCell20260131Date() {
  return (
    <div className="relative shrink-0 w-[320.79px]" data-name="div#header-cell-2026-01-31-date">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between pr-[0.01px] relative w-full">
        <DivColAuto12 />
        <DivColAuto13 />
      </div>
    </div>
  );
}

function DivDialogMantineAbiszrhqlTarget() {
  return (
    <div className="h-[30px] relative shrink-0 w-[340.29px]" data-name="div dialog#mantine-abiszrhql-target">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[10.508px] pr-[9.008px] relative size-full">
        <DivHeaderCell20260131Date />
      </div>
    </div>
  );
}

function DivScheduleRow() {
  return (
    <div className="bg-[#f3f5f7] min-h-[31.007999420166016px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="div.schedule-row">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-tl-[8px] rounded-tr-[8px]" />
      <div className="flex flex-row justify-center min-h-[inherit] size-full">
        <div className="content-start flex flex-wrap gap-0 items-start justify-center min-h-[inherit] p-[1.5px] relative w-full">
          <DivUserInfo />
          <DivDialogMantineUxmorj65DTarget />
          <DivDialogMantineAzaw27P6ITarget />
          <DivDialogMantineAf9U9ZcilTarget />
          <DivDialogMantine661Os7Fn1Target />
          <DivDialogMantineJcwjzyujhTarget />
          <DivDialogMantineI0Z9Pfe85Target />
          <DivDialogMantineAbiszrhqlTarget />
        </div>
      </div>
    </div>
  );
}

function DivScheduleHeaderWrapper() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start shrink-0 sticky top-0 w-full" data-name="div.schedule-header-wrapper">
      <DivScheduleRow />
    </div>
  );
}

function DivCol10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative self-stretch" data-name="div.col">
      <DivScheduleHeaderWrapper />
    </div>
  );
}

function DivRow9() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="div.row">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex flex-wrap items-start justify-center pl-[10px] relative w-full">
          <DivCol10 />
        </div>
      </div>
    </div>
  );
}

function DivDividerMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[-0.02px] pl-[10px] right-[-0.01px] top-[45.99px]" data-name="div.divider:margin">
      <div className="h-[1.5px] relative shrink-0 w-full" data-name="div.divider">
        <div aria-hidden="true" className="absolute border-[#ddd] border-b-[1.5px] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function OpenShiftLogo() {
  return (
    <div className="relative rounded-[2px] shrink-0 size-[25.99px]" data-name="OpenShift Logo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgOpenShiftLogo} />
      </div>
    </div>
  );
}

function DivAvatar() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[25.000049591064453px] mr-[-0.01px] pl-[1.01px] relative shrink-0 w-[24.98px]" data-name="div.avatar">
      <OpenShiftLogo />
    </div>
  );
}

function Icon52() {
  return (
    <div className="h-[16.49px] relative w-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16.4897">
        <g id="Icon">
          <path d={svgPaths.p21d6a400} fill="var(--fill-0, #999999)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore52() {
  return (
    <div className="content-stretch flex flex-col h-[17.48px] items-start relative shrink-0 w-[15.98px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon52 />
        </div>
      </div>
    </div>
  );
}

function IDialogMantineGs9Jf5Ey7Target() {
  return (
    <div className="content-stretch flex items-center pb-[1.5px] relative shrink-0 size-[15.98px]" data-name="i dialog#mantine-gs9jf5ey7-target">
      <SpanH2DRemoveBefore52 />
    </div>
  );
}

function IDialogMantineGs9Jf5Ey7TargetAlignCenter() {
  return (
    <div className="content-stretch flex items-center relative self-stretch shrink-0" data-name="i dialog#mantine-gs9jf5ey7-target:align-center">
      <IDialogMantineGs9Jf5Ey7Target />
    </div>
  );
}

function DivRow10() {
  return (
    <div className="content-start flex flex-wrap gap-[0px_8px] items-start relative shrink-0 w-full" data-name="div.row">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[12px]">
        <p className="css-ew64yg leading-[18px]">OpenShifts</p>
      </div>
      <IDialogMantineGs9Jf5Ey7TargetAlignCenter />
    </div>
  );
}

function DivInfoMargin() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.01px] pl-[8px] pt-[4px] relative shrink-0 w-[100.04px]" data-name="div.info:margin">
      <DivRow10 />
    </div>
  );
}

function DivRow11() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="div.row">
      <div className="content-start flex flex-wrap items-start justify-between pr-[25px] pt-[10px] relative size-full">
        <DivAvatar />
        <DivInfoMargin />
      </div>
    </div>
  );
}

function DivUserInfo1() {
  return (
    <div className="max-w-[160px] min-w-[145px] relative self-stretch shrink-0 w-[159.98px]" data-name="div.user-info">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] pl-[10px] relative size-full">
        <DivRow11 />
      </div>
    </div>
  );
}

function DivShiftHolder() {
  return <div className="flex-[1_0_0] h-full min-h-[46px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[45.98px] items-start justify-center max-h-[45.97999954223633px] max-w-[340.2925109863281px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-0-25">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder />
    </div>
  );
}

function DivShiftHolder1() {
  return <div className="flex-[1_0_0] h-full min-h-[46px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[45.98px] items-start justify-center max-h-[45.97999954223633px] max-w-[340.2925109863281px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-0-26">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder1 />
    </div>
  );
}

function DivShiftHolder2() {
  return <div className="flex-[1_0_0] h-full min-h-[46px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[45.98px] items-start justify-center max-h-[45.97999954223633px] max-w-[340.2925109863281px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-0-27">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder2 />
    </div>
  );
}

function DivShiftHolder3() {
  return <div className="flex-[1_0_0] h-full min-h-[46px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid3() {
  return (
    <div className="bg-[#ffe] content-stretch flex flex-[1_0_0] h-[45.98px] items-start justify-center max-h-[45.97999954223633px] max-w-[340.2925109863281px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-0-28">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder3 />
    </div>
  );
}

function DivShiftHolder4() {
  return <div className="flex-[1_0_0] h-full min-h-[46px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[45.98px] items-start justify-center max-h-[45.97999954223633px] max-w-[340.2925109863281px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-0-29">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder4 />
    </div>
  );
}

function DivShiftHolder5() {
  return <div className="flex-[1_0_0] h-full min-h-[46px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[45.98px] items-start justify-center max-h-[45.97999954223633px] max-w-[340.2925109863281px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-0-30">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder5 />
    </div>
  );
}

function DivShiftHolder6() {
  return <div className="flex-[1_0_0] h-full min-h-[46px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[45.98px] items-start justify-center max-h-[45.97999954223633px] max-w-[340.2925109863281px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-0-31">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder6 />
    </div>
  );
}

function DivRow12() {
  return (
    <div className="relative self-stretch shrink-0 w-[2382.05px]" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-start flex flex-wrap gap-0 items-start justify-center relative size-full">
        <DivUid />
        <DivUid1 />
        <DivUid2 />
        <DivUid3 />
        <DivUid4 />
        <DivUid5 />
        <DivUid6 />
      </div>
    </div>
  );
}

function DivUserRow() {
  return (
    <div className="bg-[#ebffe7] max-h-[46px] relative shrink-0 w-full" data-name="div#user-row-0">
      <div className="content-stretch flex flex-wrap gap-[0px_0.01px] items-start justify-center max-h-[inherit] overflow-auto px-[1.5px] relative w-full">
        <DivUserInfo1 />
        <DivRow12 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-r-[1.5px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function DivUserRow0Margin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[-0.02px] max-h-[46px] pl-[10px] right-[0.01px] top-0" data-name="div#user-row-0:margin">
      <DivUserRow />
    </div>
  );
}

function WiwIconAlertFilled() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="wiw-icon-alert-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p3ec5dc80} fill="var(--fill-0, #C59A27)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1231c880} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <WiwIconAlertFilled />
      </div>
    </div>
  );
}

function SvgWiwIcon() {
  return (
    <div className="relative rounded-[10px] shrink-0" data-name="svg.wiw-icon">
      <div className="content-stretch flex items-start overflow-clip p-px relative rounded-[inherit]">
        <Frame3 />
      </div>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function DivUserInfoConcernIcon() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.user-info-concern-icon">
      <SvgWiwIcon />
    </div>
  );
}

function DivDialogMantineJ1Odmc1Z9Target() {
  return (
    <div className="absolute content-stretch flex flex-col h-[25.99px] items-start justify-center left-[-20.97px] top-[9.98px] w-[19px]" data-name="div dialog#mantine-j1odmc1z9-target">
      <DivUserInfoConcernIcon />
    </div>
  );
}

function Avatar() {
  return (
    <div className="relative rounded-[2px] shrink-0 size-[25.99px]" data-name="avatar">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAvatar} />
      </div>
    </div>
  );
}

function DivAvatar1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[25.000049591064453px] right-[8px] top-0" data-name="div.avatar">
      <Avatar />
    </div>
  );
}

function DivAvatarMargin() {
  return (
    <div className="h-[24.98px] max-w-[33.00004959106445px] relative shrink-0 w-[32.98px]" data-name="div.avatar:margin">
      <DivAvatar1 />
    </div>
  );
}

function DivTextTruncate() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.text-truncate">
      <div className="flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[12px] w-full">
        <p className="css-4hzbpn leading-[12px]">du yue</p>
      </div>
    </div>
  );
}

function Span5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px]">
        <p className="css-ew64yg leading-[12px]">0</p>
      </div>
    </div>
  );
}

function ButtonClickable() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="button.clickable">
      <Span5 />
    </div>
  );
}

function DivInfo() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-start left-0 max-w-[87.49994659423828px] pb-[3.59px] right-0 top-[-3px]" data-name="div.info">
      <DivTextTruncate />
      <ButtonClickable />
    </div>
  );
}

function DivInfoMargin1() {
  return (
    <div className="h-[27.59px] max-w-[87.49994659423828px] relative shrink-0 w-[87.49px]" data-name="div.info:margin">
      <DivInfo />
    </div>
  );
}

function Icon53() {
  return (
    <div className="relative size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pc5a7f80} fill="var(--fill-0, #CCCCCC)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore53() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon53 />
        </div>
      </div>
    </div>
  );
}

function DivButtonContents14() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[4.01px] relative shrink-0" data-name="div.button-contents">
      <SpanH2DRemoveBefore53 />
    </div>
  );
}

function ButtonMenuMantineCnebvq7OeTarget() {
  return (
    <div className="content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[3.2px] shrink-0" data-name="button menu#mantine-cnebvq7oe-target">
      <DivButtonContents14 />
    </div>
  );
}

function DivCol2() {
  return (
    <div className="content-stretch flex items-start justify-end max-w-[25.000049591064453px] pr-[3.03px] relative shrink-0 w-[24.95px]" data-name="div.col-2">
      <ButtonMenuMantineCnebvq7OeTarget />
    </div>
  );
}

function DivRow13() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="div.row">
      <div className="content-start flex flex-wrap items-start justify-between pr-[0.01px] pt-[10px] relative size-full">
        <DivDialogMantineJ1Odmc1Z9Target />
        <DivAvatarMargin />
        <DivInfoMargin1 />
        <DivCol2 />
      </div>
    </div>
  );
}

function DivUserInfo2() {
  return (
    <div className="h-full max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div.user-info">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] pl-[10px] relative size-full">
        <DivRow13 />
      </div>
    </div>
  );
}

function DivShiftHolder7() {
  return <div className="flex-[1_0_0] h-full min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid56() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594622-25">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder7 />
    </div>
  );
}

function DivShiftHolder8() {
  return <div className="flex-[1_0_0] h-full min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid57() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594622-26">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder8 />
    </div>
  );
}

function DivShiftHolder9() {
  return <div className="flex-[1_0_0] h-full min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594622-27">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder9 />
    </div>
  );
}

function DivShiftHolder10() {
  return <div className="flex-[1_0_0] h-full min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid59() {
  return (
    <div className="bg-[#ffe] content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594622-28">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder10 />
    </div>
  );
}

function DivShiftHolder11() {
  return <div className="flex-[1_0_0] h-full min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid60() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594622-29">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder11 />
    </div>
  );
}

function DivShiftHolder12() {
  return <div className="flex-[1_0_0] h-full min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid61() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594622-30">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder12 />
    </div>
  );
}

function DivShiftHolder13() {
  return <div className="flex-[1_0_0] h-full min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid62() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594622-31">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder13 />
    </div>
  );
}

function DivRow14() {
  return (
    <div className="h-full relative shrink-0 w-[2382px]" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap gap-0 items-start justify-center relative size-full">
        <DivUid56 />
        <DivUid57 />
        <DivUid58 />
        <DivUid59 />
        <DivUid60 />
        <DivUid61 />
        <DivUid62 />
      </div>
    </div>
  );
}

function DivUserRow8() {
  return (
    <div className="absolute content-stretch flex flex-wrap gap-[0px_0.01px] h-[46.99px] items-start justify-center left-[9.98px] px-[1.5px] top-0 w-[2544.99px]" data-name="div#user-row-52594622">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-r-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivUserInfo2 />
      <DivRow14 />
    </div>
  );
}

function WiwIconAlertFilled1() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="wiw-icon-alert-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p3ec5dc80} fill="var(--fill-0, #C59A27)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1231c880} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <WiwIconAlertFilled1 />
      </div>
    </div>
  );
}

function SvgWiwIcon1() {
  return (
    <div className="relative rounded-[10px] shrink-0" data-name="svg.wiw-icon">
      <div className="content-stretch flex items-start overflow-clip p-px relative rounded-[inherit]">
        <Frame4 />
      </div>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function DivUserInfoConcernIcon1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.user-info-concern-icon">
      <SvgWiwIcon1 />
    </div>
  );
}

function DivDialogMantineVedcrjiq5Target() {
  return (
    <div className="absolute content-stretch flex flex-col h-[25.99px] items-start justify-center left-[-20.97px] top-[9.99px] w-[19px]" data-name="div dialog#mantine-vedcrjiq5-target">
      <DivUserInfoConcernIcon1 />
    </div>
  );
}

function Avatar1() {
  return (
    <div className="relative rounded-[2px] shrink-0 size-[25.99px]" data-name="avatar">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAvatar} />
      </div>
    </div>
  );
}

function DivAvatar2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[25.000049591064453px] right-[8px] top-0" data-name="div.avatar">
      <Avatar1 />
    </div>
  );
}

function DivAvatarMargin1() {
  return (
    <div className="h-[24.98px] max-w-[33.00004959106445px] relative shrink-0 w-[32.98px]" data-name="div.avatar:margin">
      <DivAvatar2 />
    </div>
  );
}

function DivTextTruncate1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.text-truncate">
      <div className="flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[12px] w-full">
        <p className="css-4hzbpn leading-[12px]">lan kai</p>
      </div>
    </div>
  );
}

function Span6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px]">
        <p className="css-ew64yg leading-[12px]">13</p>
      </div>
    </div>
  );
}

function ButtonClickable1() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="button.clickable">
      <Span6 />
    </div>
  );
}

function DivInfo1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-start left-0 max-w-[87.49994659423828px] pb-[3.59px] right-0 top-[-3px]" data-name="div.info">
      <DivTextTruncate1 />
      <ButtonClickable1 />
    </div>
  );
}

function DivInfoMargin2() {
  return (
    <div className="h-[27.59px] max-w-[87.49994659423828px] relative shrink-0 w-[87.49px]" data-name="div.info:margin">
      <DivInfo1 />
    </div>
  );
}

function Icon54() {
  return (
    <div className="relative size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pc5a7f80} fill="var(--fill-0, #CCCCCC)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore54() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon54 />
        </div>
      </div>
    </div>
  );
}

function DivButtonContents15() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[4.01px] relative shrink-0" data-name="div.button-contents">
      <SpanH2DRemoveBefore54 />
    </div>
  );
}

function ButtonMenuMantine7ThnmtegyTarget() {
  return (
    <div className="content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[3.2px] shrink-0" data-name="button menu#mantine-7thnmtegy-target">
      <DivButtonContents15 />
    </div>
  );
}

function DivCol11() {
  return (
    <div className="content-stretch flex items-start justify-end max-w-[25.000049591064453px] pr-[3.03px] relative shrink-0 w-[24.95px]" data-name="div.col-2">
      <ButtonMenuMantine7ThnmtegyTarget />
    </div>
  );
}

function DivRow15() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="div.row">
      <div className="content-start flex flex-wrap items-start justify-between pr-[0.01px] pt-[10px] relative size-full">
        <DivDialogMantineVedcrjiq5Target />
        <DivAvatarMargin1 />
        <DivInfoMargin2 />
        <DivCol11 />
      </div>
    </div>
  );
}

function DivUserInfo3() {
  return (
    <div className="h-[45.49px] max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div.user-info">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] pl-[10px] relative size-full">
        <DivRow15 />
      </div>
    </div>
  );
}

function DivShiftHolder14() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594617-25">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder14 />
    </div>
  );
}

function DivShiftHolder15() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid22() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594617-26">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder15 />
    </div>
  );
}

function Image1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Group">
          <path clipRule="evenodd" d="M8 0L0 8V0H8Z" fill="var(--fill-0, white)" fillOpacity="0.3" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d="M0 16L16 0V8L8 16H0Z" fill="var(--fill-0, white)" fillOpacity="0.3" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[37.99px] items-start left-0 overflow-clip pb-[18.99px] pl-[3px] pr-[311.8px] pt-[3px] top-0 w-[330.8px]" data-name="image fill">
      <Image1 />
    </div>
  );
}

function DivColAuto14() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[126.30999755859375px] mr-[-0.02px] pb-[0.51px] relative shrink-0" data-name="div.col-auto">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold','Noto_Sans_JP:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[14px] text-white" style={{ fontVariationSettings: "'wght' 600" }}>
        <p className="css-ew64yg leading-[16px]">下午4:00 – 下午11:00</p>
      </div>
    </div>
  );
}

function SpanTag() {
  return (
    <div className="bg-[rgba(0,0,0,0.25)] content-stretch flex flex-col items-start overflow-clip pb-[0.51px] px-[2px] relative rounded-[2px] shrink-0" data-name="span.tag">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white uppercase">
        <p className="css-ew64yg leading-[16px]">@ site1</p>
      </div>
    </div>
  );
}

function SpanTagMargin() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.02px] pl-[4px] relative shrink-0" data-name="span.tag:margin">
      <SpanTag />
    </div>
  );
}

function DivDetailsRow() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[9px] overflow-clip pr-[0.02px] top-[calc(50%+0.25px)]" data-name="div.details-row">
      <DivColAuto14 />
      <SpanTagMargin />
    </div>
  );
}

function DivDetails() {
  return (
    <div className="bg-[#a6115b] flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="div.details">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <ImageFill1 />
        <DivDetailsRow />
      </div>
      <div aria-hidden="true" className="absolute border-3 border-[#a6115b] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function DivDialogShift3715715419Target() {
  return (
    <div className="content-stretch flex h-[37.99px] items-start justify-center relative shrink-0 w-full" data-name="div dialog#shift_3715715419-target">
      <DivDetails />
    </div>
  );
}

function DivShiftHolder16() {
  return (
    <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px relative" data-name="div.shift-holder">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-h-[inherit] p-[4px] relative size-full">
        <DivDialogShift3715715419Target />
      </div>
    </div>
  );
}

function DivUid23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594617-27">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder16 />
    </div>
  );
}

function Image2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Group">
          <path clipRule="evenodd" d="M8 0L0 8V0H8Z" fill="var(--fill-0, white)" fillOpacity="0.3" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d="M0 16L16 0V8L8 16H0Z" fill="var(--fill-0, white)" fillOpacity="0.3" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill2() {
  return (
    <div className="absolute content-stretch flex flex-col h-[37.99px] items-start left-0 overflow-clip pb-[18.99px] pl-[3px] pr-[311.8px] pt-[3px] top-0 w-[330.8px]" data-name="image fill">
      <Image2 />
    </div>
  );
}

function DivColAuto15() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[9px] min-w-[126.30000305175781px] overflow-clip pb-[0.51px] top-[calc(50%+0.25px)]" data-name="div.col-auto">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold','Noto_Sans_JP:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#333] text-[14px]" style={{ fontVariationSettings: "'wght' 600" }}>
        <p className="css-ew64yg leading-[16px]">上午10:00 – 下午4:00</p>
      </div>
    </div>
  );
}

function DivDetails1() {
  return (
    <div className="bg-[#ccc] flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="div.details">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <ImageFill2 />
        <DivColAuto15 />
      </div>
      <div aria-hidden="true" className="absolute border-3 border-[#ccc] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function DivDialogShift3715715576Target() {
  return (
    <div className="content-stretch flex h-[37.99px] items-start justify-center relative shrink-0 w-full" data-name="div dialog#shift_3715715576-target">
      <DivDetails1 />
    </div>
  );
}

function DivShiftHolder17() {
  return (
    <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px relative" data-name="div.shift-holder">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-h-[inherit] p-[4px] relative size-full">
        <DivDialogShift3715715576Target />
      </div>
    </div>
  );
}

function DivUid24() {
  return (
    <div className="bg-[#ffe] content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594617-28">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder17 />
    </div>
  );
}

function DivShiftHolder18() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid25() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594617-29">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder18 />
    </div>
  );
}

function DivShiftHolder19() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594617-30">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder19 />
    </div>
  );
}

function DivShiftHolder20() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid27() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594617-31">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder20 />
    </div>
  );
}

function DivRow16() {
  return (
    <div className="h-[45.49px] relative shrink-0 w-[2382px]" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap gap-0 items-start justify-center relative size-full">
        <DivUid21 />
        <DivUid22 />
        <DivUid23 />
        <DivUid24 />
        <DivUid25 />
        <DivUid26 />
        <DivUid27 />
      </div>
    </div>
  );
}

function DivUserRow3() {
  return (
    <div className="absolute content-start flex flex-wrap gap-[0px_0.01px] h-[46.99px] items-start justify-center left-[9.98px] pt-[1.5px] px-[1.5px] top-[46.99px] w-[2544.99px]" data-name="div#user-row-52594617">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-r-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivUserInfo3 />
      <DivRow16 />
    </div>
  );
}

function WiwIconAlertFilled2() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="wiw-icon-alert-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p3ec5dc80} fill="var(--fill-0, #C59A27)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1231c880} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <WiwIconAlertFilled2 />
      </div>
    </div>
  );
}

function SvgWiwIcon2() {
  return (
    <div className="relative rounded-[10px] shrink-0" data-name="svg.wiw-icon">
      <div className="content-stretch flex items-start overflow-clip p-px relative rounded-[inherit]">
        <Frame5 />
      </div>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function DivUserInfoConcernIcon2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.user-info-concern-icon">
      <SvgWiwIcon2 />
    </div>
  );
}

function DivDialogMantineAk1Rsyxf9Target() {
  return (
    <div className="absolute content-stretch flex flex-col h-[25.99px] items-start justify-center left-[-20.97px] top-[9.99px] w-[19px]" data-name="div dialog#mantine-ak1rsyxf9-target">
      <DivUserInfoConcernIcon2 />
    </div>
  );
}

function Avatar2() {
  return (
    <div className="relative rounded-[2px] shrink-0 size-[25.99px]" data-name="avatar">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAvatar} />
      </div>
    </div>
  );
}

function DivAvatar3() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[25.000049591064453px] right-[8px] top-0" data-name="div.avatar">
      <Avatar2 />
    </div>
  );
}

function DivAvatarMargin2() {
  return (
    <div className="h-[24.98px] max-w-[33.00004959106445px] relative shrink-0 w-[32.98px]" data-name="div.avatar:margin">
      <DivAvatar3 />
    </div>
  );
}

function DivTextTruncate2() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.text-truncate">
      <div className="flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[12px] w-full">
        <p className="css-4hzbpn leading-[12px]">ma runjia</p>
      </div>
    </div>
  );
}

function Span7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px]">
        <p className="css-ew64yg leading-[12px]">0</p>
      </div>
    </div>
  );
}

function ButtonClickable2() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="button.clickable">
      <Span7 />
    </div>
  );
}

function DivInfo2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-start left-0 max-w-[87.49994659423828px] pb-[3.59px] right-0 top-[-3px]" data-name="div.info">
      <DivTextTruncate2 />
      <ButtonClickable2 />
    </div>
  );
}

function DivInfoMargin3() {
  return (
    <div className="h-[27.59px] max-w-[87.49994659423828px] relative shrink-0 w-[87.49px]" data-name="div.info:margin">
      <DivInfo2 />
    </div>
  );
}

function Icon55() {
  return (
    <div className="relative size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pc5a7f80} fill="var(--fill-0, #CCCCCC)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore55() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon55 />
        </div>
      </div>
    </div>
  );
}

function DivButtonContents16() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[4.01px] relative shrink-0" data-name="div.button-contents">
      <SpanH2DRemoveBefore55 />
    </div>
  );
}

function ButtonMenuMantineVqjhmbbxcTarget() {
  return (
    <div className="content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[3.2px] shrink-0" data-name="button menu#mantine-vqjhmbbxc-target">
      <DivButtonContents16 />
    </div>
  );
}

function DivCol12() {
  return (
    <div className="content-stretch flex items-start justify-end max-w-[25.000049591064453px] pr-[3.03px] relative shrink-0 w-[24.95px]" data-name="div.col-2">
      <ButtonMenuMantineVqjhmbbxcTarget />
    </div>
  );
}

function DivRow17() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="div.row">
      <div className="content-start flex flex-wrap items-start justify-between pr-[0.01px] pt-[10px] relative size-full">
        <DivDialogMantineAk1Rsyxf9Target />
        <DivAvatarMargin2 />
        <DivInfoMargin3 />
        <DivCol12 />
      </div>
    </div>
  );
}

function DivUserInfo4() {
  return (
    <div className="h-[45.49px] max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div.user-info">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] pl-[10px] relative size-full">
        <DivRow17 />
      </div>
    </div>
  );
}

function DivShiftHolder21() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid42() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594620-25">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder21 />
    </div>
  );
}

function DivShiftHolder22() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid43() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594620-26">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder22 />
    </div>
  );
}

function DivShiftHolder23() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid44() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594620-27">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder23 />
    </div>
  );
}

function DivShiftHolder24() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid45() {
  return (
    <div className="bg-[#ffe] content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594620-28">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder24 />
    </div>
  );
}

function DivShiftHolder25() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid46() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594620-29">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder25 />
    </div>
  );
}

function DivShiftHolder26() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid47() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594620-30">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder26 />
    </div>
  );
}

function DivShiftHolder27() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid48() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594620-31">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder27 />
    </div>
  );
}

function DivRow18() {
  return (
    <div className="h-[45.49px] relative shrink-0 w-[2382px]" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap gap-0 items-start justify-center relative size-full">
        <DivUid42 />
        <DivUid43 />
        <DivUid44 />
        <DivUid45 />
        <DivUid46 />
        <DivUid47 />
        <DivUid48 />
      </div>
    </div>
  );
}

function DivUserRow6() {
  return (
    <div className="absolute content-start flex flex-wrap gap-[0px_0.01px] h-[46.99px] items-start justify-center left-[9.98px] pt-[1.5px] px-[1.5px] top-[93.98px] w-[2544.99px]" data-name="div#user-row-52594620">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-r-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivUserInfo4 />
      <DivRow18 />
    </div>
  );
}

function WiwIconAlertFilled3() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="wiw-icon-alert-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p3ec5dc80} fill="var(--fill-0, #C59A27)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1231c880} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <WiwIconAlertFilled3 />
      </div>
    </div>
  );
}

function SvgWiwIcon3() {
  return (
    <div className="relative rounded-[10px] shrink-0" data-name="svg.wiw-icon">
      <div className="content-stretch flex items-start overflow-clip p-px relative rounded-[inherit]">
        <Frame6 />
      </div>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function DivUserInfoConcernIcon3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.user-info-concern-icon">
      <SvgWiwIcon3 />
    </div>
  );
}

function DivDialogMantineDhks8Ik9ZTarget() {
  return (
    <div className="absolute content-stretch flex flex-col h-[25.99px] items-start justify-center left-[-20.97px] top-[9.98px] w-[19px]" data-name="div dialog#mantine-dhks8ik9z-target">
      <DivUserInfoConcernIcon3 />
    </div>
  );
}

function Avatar3() {
  return (
    <div className="relative rounded-[2px] shrink-0 size-[25.99px]" data-name="avatar">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAvatar} />
      </div>
    </div>
  );
}

function DivAvatar4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[25.000049591064453px] right-[8px] top-0" data-name="div.avatar">
      <Avatar3 />
    </div>
  );
}

function DivAvatarMargin3() {
  return (
    <div className="h-[24.98px] max-w-[33.00004959106445px] relative shrink-0 w-[32.98px]" data-name="div.avatar:margin">
      <DivAvatar4 />
    </div>
  );
}

function DivTextTruncate3() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.text-truncate">
      <div className="flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[12px] w-full">
        <p className="css-4hzbpn leading-[12px]">wang hanbin</p>
      </div>
    </div>
  );
}

function Span8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px]">
        <p className="css-ew64yg leading-[12px]">0</p>
      </div>
    </div>
  );
}

function ButtonClickable3() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="button.clickable">
      <Span8 />
    </div>
  );
}

function DivInfo3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-start left-0 max-w-[87.49994659423828px] pb-[3.59px] right-0 top-[-3px]" data-name="div.info">
      <DivTextTruncate3 />
      <ButtonClickable3 />
    </div>
  );
}

function DivInfoMargin4() {
  return (
    <div className="h-[27.59px] max-w-[87.49994659423828px] relative shrink-0 w-[87.49px]" data-name="div.info:margin">
      <DivInfo3 />
    </div>
  );
}

function Icon56() {
  return (
    <div className="relative size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pc5a7f80} fill="var(--fill-0, #CCCCCC)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore56() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon56 />
        </div>
      </div>
    </div>
  );
}

function DivButtonContents17() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[4.01px] relative shrink-0" data-name="div.button-contents">
      <SpanH2DRemoveBefore56 />
    </div>
  );
}

function ButtonMenuMantineBg8IzjlnbTarget() {
  return (
    <div className="content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[3.2px] shrink-0" data-name="button menu#mantine-bg8izjlnb-target">
      <DivButtonContents17 />
    </div>
  );
}

function DivCol13() {
  return (
    <div className="content-stretch flex items-start justify-end max-w-[25.000049591064453px] pr-[3.03px] relative shrink-0 w-[24.95px]" data-name="div.col-2">
      <ButtonMenuMantineBg8IzjlnbTarget />
    </div>
  );
}

function DivRow19() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="div.row">
      <div className="content-start flex flex-wrap items-start justify-between pr-[0.01px] pt-[10px] relative size-full">
        <DivDialogMantineDhks8Ik9ZTarget />
        <DivAvatarMargin3 />
        <DivInfoMargin4 />
        <DivCol13 />
      </div>
    </div>
  );
}

function DivUserInfo5() {
  return (
    <div className="h-[45.49px] max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div.user-info">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] pl-[10px] relative size-full">
        <DivRow19 />
      </div>
    </div>
  );
}

function DivShiftHolder28() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid49() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594621-25">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder28 />
    </div>
  );
}

function DivShiftHolder29() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594621-26">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder29 />
    </div>
  );
}

function DivShiftHolder30() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid51() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594621-27">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder30 />
    </div>
  );
}

function DivShiftHolder31() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid52() {
  return (
    <div className="bg-[#ffe] content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594621-28">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder31 />
    </div>
  );
}

function DivShiftHolder32() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid53() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594621-29">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder32 />
    </div>
  );
}

function DivShiftHolder33() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid54() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594621-30">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder33 />
    </div>
  );
}

function DivShiftHolder34() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid55() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594621-31">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder34 />
    </div>
  );
}

function DivRow20() {
  return (
    <div className="h-[45.49px] relative shrink-0 w-[2382px]" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap gap-0 items-start justify-center relative size-full">
        <DivUid49 />
        <DivUid50 />
        <DivUid51 />
        <DivUid52 />
        <DivUid53 />
        <DivUid54 />
        <DivUid55 />
      </div>
    </div>
  );
}

function DivUserRow7() {
  return (
    <div className="absolute content-start flex flex-wrap gap-[0px_0.01px] h-[46.99px] items-start justify-center left-[9.98px] pt-[1.5px] px-[1.5px] top-[141px] w-[2544.99px]" data-name="div#user-row-52594621">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-r-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivUserInfo5 />
      <DivRow20 />
    </div>
  );
}

function Avatar4() {
  return (
    <div className="relative rounded-[2px] shrink-0 size-[25.99px]" data-name="avatar">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAvatar} />
      </div>
    </div>
  );
}

function DivAvatar5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[25.000049591064453px] right-[8px] top-0" data-name="div.avatar">
      <Avatar4 />
    </div>
  );
}

function DivAvatarMargin4() {
  return (
    <div className="h-[24.98px] max-w-[33.00004959106445px] relative shrink-0 w-[32.98px]" data-name="div.avatar:margin">
      <DivAvatar5 />
    </div>
  );
}

function DivTextTruncate4() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.text-truncate">
      <div className="flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[12px] w-full">
        <p className="css-4hzbpn leading-[12px]">Wei Si</p>
      </div>
    </div>
  );
}

function Span9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px]">
        <p className="css-ew64yg leading-[12px]">9</p>
      </div>
    </div>
  );
}

function ButtonClickable4() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="button.clickable">
      <Span9 />
    </div>
  );
}

function DivInfo4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-start left-0 max-w-[87.49994659423828px] pb-[3.59px] right-0 top-[-3px]" data-name="div.info">
      <DivTextTruncate4 />
      <ButtonClickable4 />
    </div>
  );
}

function DivInfoMargin5() {
  return (
    <div className="h-[27.59px] max-w-[87.49994659423828px] relative shrink-0 w-[87.49px]" data-name="div.info:margin">
      <DivInfo4 />
    </div>
  );
}

function Icon57() {
  return (
    <div className="relative size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pc5a7f80} fill="var(--fill-0, #CCCCCC)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore57() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon57 />
        </div>
      </div>
    </div>
  );
}

function DivButtonContents18() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[4.01px] relative shrink-0" data-name="div.button-contents">
      <SpanH2DRemoveBefore57 />
    </div>
  );
}

function ButtonMenuMantineY5Eak2Yh1Target() {
  return (
    <div className="content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[3.2px] shrink-0" data-name="button menu#mantine-y5eak2yh1-target">
      <DivButtonContents18 />
    </div>
  );
}

function DivCol14() {
  return (
    <div className="content-stretch flex items-start justify-end max-w-[25.000049591064453px] pr-[3.03px] relative shrink-0 w-[24.95px]" data-name="div.col-2">
      <ButtonMenuMantineY5Eak2Yh1Target />
    </div>
  );
}

function DivRow21() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="div.row">
      <div className="content-start flex flex-wrap items-start justify-between pr-[0.01px] pt-[10px] relative size-full">
        <DivAvatarMargin4 />
        <DivInfoMargin5 />
        <DivCol14 />
      </div>
    </div>
  );
}

function DivUserInfo6() {
  return (
    <div className="h-[45.49px] max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div.user-info">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] pl-[10px] relative size-full">
        <DivRow21 />
      </div>
    </div>
  );
}

function DivShiftHolder35() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594235-25">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder35 />
    </div>
  );
}

function DivShiftHolder36() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594235-26">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder36 />
    </div>
  );
}

function DivColAuto16() {
  return (
    <div className="min-w-[119.12999725341797px] relative shrink-0" data-name="div.col-auto">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-w-[inherit] overflow-clip pb-[0.51px] relative rounded-[inherit]">
        <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold','Noto_Sans_JP:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[14px] text-white" style={{ fontVariationSettings: "'wght' 600" }}>
          <p className="css-ew64yg leading-[16px]">上午9:00 – 下午6:00</p>
        </div>
      </div>
    </div>
  );
}

function DivDetails2() {
  return (
    <div className="bg-[#54a4cc] flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="div.details">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center pl-[9px] pr-[3px] py-[3px] relative size-full">
          <DivColAuto16 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-3 border-[#54a4cc] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function DivDialogShift3715715081Target() {
  return (
    <div className="content-stretch flex h-[37.99px] items-start justify-center relative shrink-0 w-full" data-name="div dialog#shift_3715715081-target">
      <DivDetails2 />
    </div>
  );
}

function DivShiftHolder37() {
  return (
    <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px relative" data-name="div.shift-holder">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-h-[inherit] p-[4px] relative size-full">
        <DivDialogShift3715715081Target />
      </div>
    </div>
  );
}

function DivUid16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594235-27">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder37 />
    </div>
  );
}

function DivShiftHolder38() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid17() {
  return (
    <div className="bg-[#ffe] content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594235-28">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder38 />
    </div>
  );
}

function DivShiftHolder39() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594235-29">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder39 />
    </div>
  );
}

function DivShiftHolder40() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594235-30">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder40 />
    </div>
  );
}

function DivShiftHolder41() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594235-31">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder41 />
    </div>
  );
}

function DivRow22() {
  return (
    <div className="h-[45.49px] relative shrink-0 w-[2382px]" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap gap-0 items-start justify-center relative size-full">
        <DivUid14 />
        <DivUid15 />
        <DivUid16 />
        <DivUid17 />
        <DivUid18 />
        <DivUid19 />
        <DivUid20 />
      </div>
    </div>
  );
}

function DivUserRow2() {
  return (
    <div className="absolute content-start flex flex-wrap gap-[0px_0.01px] h-[46.99px] items-start justify-center left-[9.98px] pt-[1.5px] px-[1.5px] top-[187.99px] w-[2544.99px]" data-name="div#user-row-52594235">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-r-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivUserInfo6 />
      <DivRow22 />
    </div>
  );
}

function WiwIconAlertFilled4() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="wiw-icon-alert-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p3ec5dc80} fill="var(--fill-0, #C59A27)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1231c880} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <WiwIconAlertFilled4 />
      </div>
    </div>
  );
}

function SvgWiwIcon4() {
  return (
    <div className="relative rounded-[10px] shrink-0" data-name="svg.wiw-icon">
      <div className="content-stretch flex items-start overflow-clip p-px relative rounded-[inherit]">
        <Frame7 />
      </div>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function DivUserInfoConcernIcon4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.user-info-concern-icon">
      <SvgWiwIcon4 />
    </div>
  );
}

function DivDialogMantineNbn9Cbp1KTarget() {
  return (
    <div className="absolute content-stretch flex flex-col h-[25.99px] items-start justify-center left-[-20.97px] top-[9.99px] w-[19px]" data-name="div dialog#mantine-nbn9cbp1k-target">
      <DivUserInfoConcernIcon4 />
    </div>
  );
}

function Avatar5() {
  return (
    <div className="relative rounded-[2px] shrink-0 size-[25.99px]" data-name="avatar">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAvatar} />
      </div>
    </div>
  );
}

function DivAvatar6() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[25.000049591064453px] right-[8px] top-0" data-name="div.avatar">
      <Avatar5 />
    </div>
  );
}

function DivAvatarMargin5() {
  return (
    <div className="h-[24.98px] max-w-[33.00004959106445px] relative shrink-0 w-[32.98px]" data-name="div.avatar:margin">
      <DivAvatar6 />
    </div>
  );
}

function DivTextTruncate5() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.text-truncate">
      <div className="flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[12px] w-full">
        <p className="css-4hzbpn leading-[12px]">wu jiajin</p>
      </div>
    </div>
  );
}

function Span10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px]">
        <p className="css-ew64yg leading-[12px]">0</p>
      </div>
    </div>
  );
}

function ButtonClickable5() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="button.clickable">
      <Span10 />
    </div>
  );
}

function DivInfo5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-start left-0 max-w-[87.49994659423828px] pb-[3.59px] right-0 top-[-3px]" data-name="div.info">
      <DivTextTruncate5 />
      <ButtonClickable5 />
    </div>
  );
}

function DivInfoMargin6() {
  return (
    <div className="h-[27.59px] max-w-[87.49994659423828px] relative shrink-0 w-[87.49px]" data-name="div.info:margin">
      <DivInfo5 />
    </div>
  );
}

function Icon58() {
  return (
    <div className="relative size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pc5a7f80} fill="var(--fill-0, #CCCCCC)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore58() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon58 />
        </div>
      </div>
    </div>
  );
}

function DivButtonContents19() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[4.01px] relative shrink-0" data-name="div.button-contents">
      <SpanH2DRemoveBefore58 />
    </div>
  );
}

function ButtonMenuMantineLdg4SmrugTarget() {
  return (
    <div className="content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[3.2px] shrink-0" data-name="button menu#mantine-ldg4smrug-target">
      <DivButtonContents19 />
    </div>
  );
}

function DivCol15() {
  return (
    <div className="content-stretch flex items-start justify-end max-w-[25.000049591064453px] pr-[3.03px] relative shrink-0 w-[24.95px]" data-name="div.col-2">
      <ButtonMenuMantineLdg4SmrugTarget />
    </div>
  );
}

function DivRow23() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="div.row">
      <div className="content-start flex flex-wrap items-start justify-between pr-[0.01px] pt-[10px] relative size-full">
        <DivDialogMantineNbn9Cbp1KTarget />
        <DivAvatarMargin5 />
        <DivInfoMargin6 />
        <DivCol15 />
      </div>
    </div>
  );
}

function DivUserInfo7() {
  return (
    <div className="h-[45.49px] max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div.user-info">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] pl-[10px] relative size-full">
        <DivRow23 />
      </div>
    </div>
  );
}

function DivShiftHolder42() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid28() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594618-25">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder42 />
    </div>
  );
}

function DivShiftHolder43() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid29() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594618-26">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder43 />
    </div>
  );
}

function DivShiftHolder44() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid30() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594618-27">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder44 />
    </div>
  );
}

function DivShiftHolder45() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid31() {
  return (
    <div className="bg-[#ffe] content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594618-28">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder45 />
    </div>
  );
}

function DivShiftHolder46() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid32() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594618-29">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder46 />
    </div>
  );
}

function DivShiftHolder47() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid33() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594618-30">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder47 />
    </div>
  );
}

function DivShiftHolder48() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid34() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594618-31">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder48 />
    </div>
  );
}

function DivRow24() {
  return (
    <div className="h-[45.49px] relative shrink-0 w-[2382px]" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap gap-0 items-start justify-center relative size-full">
        <DivUid28 />
        <DivUid29 />
        <DivUid30 />
        <DivUid31 />
        <DivUid32 />
        <DivUid33 />
        <DivUid34 />
      </div>
    </div>
  );
}

function DivUserRow4() {
  return (
    <div className="absolute content-start flex flex-wrap gap-[0px_0.01px] h-[46.99px] items-start justify-center left-[9.98px] pt-[1.5px] px-[1.5px] top-[234.98px] w-[2544.99px]" data-name="div#user-row-52594618">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-r-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivUserInfo7 />
      <DivRow24 />
    </div>
  );
}

function WiwIconAlertFilled5() {
  return (
    <div className="absolute inset-0 overflow-clip" data-name="wiw-icon-alert-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p3ec5dc80} fill="var(--fill-0, #C59A27)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1231c880} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <WiwIconAlertFilled5 />
      </div>
    </div>
  );
}

function SvgWiwIcon5() {
  return (
    <div className="relative rounded-[10px] shrink-0" data-name="svg.wiw-icon">
      <div className="content-stretch flex items-start overflow-clip p-px relative rounded-[inherit]">
        <Frame8 />
      </div>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function DivUserInfoConcernIcon5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.user-info-concern-icon">
      <SvgWiwIcon5 />
    </div>
  );
}

function DivDialogMantine4Bjltjs1ATarget() {
  return (
    <div className="absolute content-stretch flex flex-col h-[25.99px] items-start justify-center left-[-20.97px] top-[9.98px] w-[19px]" data-name="div dialog#mantine-4bjltjs1a-target">
      <DivUserInfoConcernIcon5 />
    </div>
  );
}

function Avatar6() {
  return (
    <div className="relative rounded-[2px] shrink-0 size-[25.99px]" data-name="avatar">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAvatar} />
      </div>
    </div>
  );
}

function DivAvatar7() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[25.000049591064453px] right-[8px] top-0" data-name="div.avatar">
      <Avatar6 />
    </div>
  );
}

function DivAvatarMargin6() {
  return (
    <div className="h-[24.98px] max-w-[33.00004959106445px] relative shrink-0 w-[32.98px]" data-name="div.avatar:margin">
      <DivAvatar7 />
    </div>
  );
}

function DivTextTruncate6() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.text-truncate">
      <div className="flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[12px] w-full">
        <p className="css-4hzbpn leading-[12px]">zhang liang</p>
      </div>
    </div>
  );
}

function Span11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px]">
        <p className="css-ew64yg leading-[12px]">0</p>
      </div>
    </div>
  );
}

function ButtonClickable6() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="button.clickable">
      <Span11 />
    </div>
  );
}

function DivInfo6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-start left-0 max-w-[87.49994659423828px] pb-[3.59px] right-0 top-[-3px]" data-name="div.info">
      <DivTextTruncate6 />
      <ButtonClickable6 />
    </div>
  );
}

function DivInfoMargin7() {
  return (
    <div className="h-[27.59px] max-w-[87.49994659423828px] relative shrink-0 w-[87.49px]" data-name="div.info:margin">
      <DivInfo6 />
    </div>
  );
}

function Icon59() {
  return (
    <div className="relative size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pc5a7f80} fill="var(--fill-0, #CCCCCC)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore59() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[12px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon59 />
        </div>
      </div>
    </div>
  );
}

function DivButtonContents20() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[4.01px] relative shrink-0" data-name="div.button-contents">
      <SpanH2DRemoveBefore59 />
    </div>
  );
}

function ButtonMenuMantineCuw3N97L1Target() {
  return (
    <div className="content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[3.2px] shrink-0" data-name="button menu#mantine-cuw3n97l1-target">
      <DivButtonContents20 />
    </div>
  );
}

function DivCol16() {
  return (
    <div className="content-stretch flex items-start justify-end max-w-[25.000049591064453px] pr-[3.03px] relative shrink-0 w-[24.95px]" data-name="div.col-2">
      <ButtonMenuMantineCuw3N97L1Target />
    </div>
  );
}

function DivRow25() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="div.row">
      <div className="content-start flex flex-wrap items-start justify-between pr-[0.01px] pt-[10px] relative size-full">
        <DivDialogMantine4Bjltjs1ATarget />
        <DivAvatarMargin6 />
        <DivInfoMargin7 />
        <DivCol16 />
      </div>
    </div>
  );
}

function DivUserInfo8() {
  return (
    <div className="h-[45.49px] max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div.user-info">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] pl-[10px] relative size-full">
        <DivRow25 />
      </div>
    </div>
  );
}

function DivShiftHolder49() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594619-25">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder49 />
    </div>
  );
}

function DivShiftHolder50() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594619-26">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder50 />
    </div>
  );
}

function DivShiftHolder51() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid37() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594619-27">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder51 />
    </div>
  );
}

function DivShiftHolder52() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid38() {
  return (
    <div className="bg-[#ffe] content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594619-28">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder52 />
    </div>
  );
}

function DivShiftHolder53() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid39() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594619-29">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder53 />
    </div>
  );
}

function DivShiftHolder54() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid40() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594619-30">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder54 />
    </div>
  );
}

function DivShiftHolder55() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid41() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid-52594619-31">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder55 />
    </div>
  );
}

function DivRow26() {
  return (
    <div className="h-[45.49px] relative shrink-0 w-[2382px]" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap gap-0 items-start justify-center relative size-full">
        <DivUid35 />
        <DivUid36 />
        <DivUid37 />
        <DivUid38 />
        <DivUid39 />
        <DivUid40 />
        <DivUid41 />
      </div>
    </div>
  );
}

function DivUserRow5() {
  return (
    <div className="absolute content-start flex flex-wrap gap-[0px_0.01px] h-[46.99px] items-start justify-center left-[9.98px] pt-[1.5px] px-[1.5px] top-[282px] w-[2544.99px]" data-name="div#user-row-52594619">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-r-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivUserInfo8 />
      <DivRow26 />
    </div>
  );
}

function Icon60() {
  return (
    <div className="relative size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p1f00c000} fill="var(--fill-0, #51A33D)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore60() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[24px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon60 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon19() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[3.84px] pt-[3px] relative shrink-0 size-[30.84px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore60 />
    </div>
  );
}

function SpanLabel() {
  return (
    <div className="content-stretch flex flex-col items-center pl-[4px] relative shrink-0" data-name="span.label">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#51a33d] text-[12px] text-center uppercase">
        <p className="css-ew64yg leading-[18px]">Add User</p>
      </div>
    </div>
  );
}

function DivButtonContents21() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="div.button-contents">
      <IWiwIcon19 />
      <SpanLabel />
    </div>
  );
}

function ButtonMenuMantine4Ee9W6ByvTarget() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[3.2px]" data-name="button menu#mantine-4ee9w6byv-target">
      <div className="content-stretch flex flex-col items-start pb-[7.34px] pl-[10px] pt-[7.31px] relative w-full">
        <DivButtonContents21 />
      </div>
    </div>
  );
}

function DivUserInfo9() {
  return (
    <div className="bg-white flex-[1_0_0] max-w-[160px] min-h-px min-w-[145px] relative w-full" data-name="div.user-info">
      <div className="flex flex-row justify-center max-w-[inherit] min-w-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center max-w-[inherit] min-w-[inherit] pr-[8px] relative size-full">
          <ButtonMenuMantine4Ee9W6ByvTarget />
        </div>
      </div>
    </div>
  );
}

function DivDialogMantineFnigju0T3Target() {
  return (
    <div className="h-[45.49px] max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div dialog#mantine-fnigju0t3-target">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center max-w-[inherit] min-w-[inherit] relative size-full">
        <DivUserInfo9 />
      </div>
    </div>
  );
}

function DivShiftHolder56() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid--1-25">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder56 />
    </div>
  );
}

function DivShiftHolder57() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid--1-26">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder57 />
    </div>
  );
}

function DivShiftHolder58() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid--1-27">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder58 />
    </div>
  );
}

function DivShiftHolder59() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid10() {
  return (
    <div className="bg-[#ffe] content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid--1-28">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder59 />
    </div>
  );
}

function DivShiftHolder60() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid--1-29">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder60 />
    </div>
  );
}

function DivShiftHolder61() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid--1-30">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder61 />
    </div>
  );
}

function DivShiftHolder62() {
  return <div className="flex-[1_0_0] h-[47.008px] min-h-[47.007999420166016px] min-w-px" data-name="div.shift-holder" />;
}

function DivUid13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-start justify-center max-w-[340.2853698730469px] min-h-px min-w-px pl-[1.5px] relative" data-name="div#uid--1-31">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <DivShiftHolder62 />
    </div>
  );
}

function DivRow27() {
  return (
    <div className="h-[45.49px] opacity-50 relative shrink-0 w-[2382px]" data-name="div.row">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-wrap gap-0 items-start justify-center relative size-full">
        <DivUid7 />
        <DivUid8 />
        <DivUid9 />
        <DivUid10 />
        <DivUid11 />
        <DivUid12 />
        <DivUid13 />
      </div>
    </div>
  );
}

function DivUserRow1() {
  return (
    <div className="absolute content-start flex flex-wrap gap-[0px_0.01px] h-[46.99px] items-start justify-center left-[9.98px] pt-[1.5px] px-[1.5px] top-[328.99px] w-[2544.99px]" data-name="div#user-row--1">
      <div aria-hidden="true" className="absolute border-[#ddd] border-l-[1.5px] border-r-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivDialogMantineFnigju0T3Target />
      <DivRow27 />
    </div>
  );
}

function DivSelectSingleValue3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.985px] relative shrink-0 w-full" data-name="div.Select__single-value">
      <div className="flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[14px] not-italic relative shrink-0 text-[#333] text-[12px] text-shadow-[0px_1px_0px_white] w-full">
        <p className="css-4hzbpn mb-0">Assigned Total</p>
        <p className="css-4hzbpn">22.00 hours</p>
      </div>
    </div>
  );
}

function DivSelectValueContainer3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-h-px min-w-px pb-[3.51px] pt-[2.495px] relative z-[2]" data-name="div.Select__value-container">
      <DivSelectSingleValue3 />
    </div>
  );
}

function SpanSelectIndicatorSeparatorAlignStretch2() {
  return (
    <div className="content-stretch flex h-full items-start relative shrink-0" data-name="span.Select__indicator-separator:align-stretch">
      <div className="bg-[#eee] h-full shrink-0 w-[0.98px]" data-name="span.Select__indicator-separator" />
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 size-[13.99px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.99 13.99">
        <g id="wiw-icon-chevron-down">
          <path clipRule="evenodd" d={svgPaths.p1188a800} fill="var(--fill-0, #999999)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Span12() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="span">
      <Frame9 />
    </div>
  );
}

function DivSelectIndicator3() {
  return (
    <div className="content-stretch flex items-start px-[10px] py-[4px] relative shrink-0" data-name="div.Select__indicator">
      <Span12 />
    </div>
  );
}

function DivSelectIndicators3() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-center relative shrink-0" data-name="div.Select__indicators">
      <SpanSelectIndicatorSeparatorAlignStretch2 />
      <DivSelectIndicator3 />
    </div>
  );
}

function DivSelectIndicatorsAlignStretch3() {
  return (
    <div className="content-stretch flex h-full items-start relative shrink-0 z-[1]" data-name="div.Select__indicators:align-stretch">
      <DivSelectIndicators3 />
    </div>
  );
}

function DivSelectControl3() {
  return (
    <div className="content-center flex flex-wrap isolate items-center justify-between min-h-px pl-[9.99px] relative rounded-[4px] shrink-0 w-[161.98px]" data-name="div.Select__control">
      <DivSelectValueContainer3 />
      <div className="flex flex-row items-center self-stretch">
        <DivSelectIndicatorsAlignStretch3 />
      </div>
    </div>
  );
}

function DivCol17() {
  return (
    <div className="h-[34.99px] max-w-[160px] min-w-[145px] relative shrink-0 w-[159.98px]" data-name="div.col">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start max-w-[inherit] min-w-[inherit] relative size-full">
        <DivSelectControl3 />
      </div>
    </div>
  );
}

function DivCol18() {
  return (
    <div className="h-[34.99px] relative shrink-0 w-[340.27px]" data-name="div.col">
      <div aria-hidden="true" className="absolute border-[#ccc] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[35px] justify-center leading-[0] left-[calc(50%+0.89px)] not-italic text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] top-[16.5px] w-[6.489px]">
          <p className="css-4hzbpn leading-[35px]">0</p>
        </div>
      </div>
    </div>
  );
}

function DivCol19() {
  return (
    <div className="h-[34.99px] relative shrink-0 w-[340.29px]" data-name="div.col">
      <div aria-hidden="true" className="absolute border-[#ccc] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[35px] justify-center leading-[0] left-[calc(50%+0.91px)] not-italic text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] top-[16.5px] w-[6.489px]">
          <p className="css-4hzbpn leading-[35px]">0</p>
        </div>
      </div>
    </div>
  );
}

function DivCol20() {
  return (
    <div className="h-[34.99px] relative shrink-0 w-[340.29px]" data-name="div.col">
      <div aria-hidden="true" className="absolute border-[#ccc] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[35px] justify-center leading-[0] left-[calc(50%+0.91px)] not-italic text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] top-[16.5px] w-[12.672px]">
          <p className="css-4hzbpn leading-[35px]">16</p>
        </div>
      </div>
    </div>
  );
}

function DivCol21() {
  return (
    <div className="h-[34.99px] relative shrink-0 w-[340.29px]" data-name="div.col">
      <div aria-hidden="true" className="absolute border-[#ccc] border-l-[1.5px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] h-[35px] justify-center leading-[0] left-[calc(50%+0.91px)] not-italic text-[#666] text-[12px] text-center text-shadow-[0px_1px_0px_white] top-[16.5px] w-[6.489px]">
          <p className="css-4hzbpn leading-[35px]">6</p>
        </div>
      </div>
    </div>
  );
}

function DivRow28() {
  return (
    <div className="content-stretch flex items-start justify-center pt-[1.5px] shrink-0 sticky top-0 w-full" data-name="div.row">
      <div aria-hidden="true" className="absolute border-[#ddd] border-solid border-t-[1.5px] inset-0 pointer-events-none" />
      <DivCol17 />
      <DivCol18 />
      <DivCol19 />
      <DivCol20 />
      <DivCol21 />
      <DivCol19 />
      <DivCol19 />
      <DivCol19 />
    </div>
  );
}

function DivCol22() {
  return (
    <div className="flex-[1_0_0] h-[36.49px] min-h-px min-w-px relative" data-name="div.col">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <DivRow28 />
      </div>
    </div>
  );
}

function DivRow29() {
  return (
    <div className="bg-[#f3f5f7] relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="div.row">
      <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none rounded-bl-[8px] rounded-br-[8px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="content-start flex flex-wrap items-start justify-center p-[1.5px] relative w-full">
          <DivCol22 />
        </div>
      </div>
    </div>
  );
}

function DivCol23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[39.49px] items-start min-h-px min-w-px relative" data-name="div.col">
      <DivRow29 />
    </div>
  );
}

function DivRow30() {
  return (
    <div className="absolute content-start flex flex-wrap h-[30.98px] items-start justify-center left-[9.98px] top-[375.98px] w-[2544.98px]" data-name="div.row">
      <DivCol23 />
    </div>
  );
}

function Div1() {
  return (
    <div className="h-[960px] min-h-[960px] relative shrink-0 w-full" data-name="div">
      <DivUserRow8 />
      <DivUserRow3 />
      <DivUserRow6 />
      <DivUserRow7 />
      <DivUserRow2 />
      <DivUserRow4 />
      <DivUserRow5 />
      <DivUserRow1 />
      <DivRow30 />
    </div>
  );
}

function DivScheduleBuilder() {
  return (
    <div className="content-stretch flex flex-col h-[960px] items-start relative shrink-0 w-[2554.99px]" data-name="div.schedule-builder">
      <Div1 />
    </div>
  );
}

function DivAutosizerContainer() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[47.49px_-0.02px_-0.01px_0] items-start" data-name="div.autosizer-container">
      <DivScheduleBuilder />
    </div>
  );
}

function DivCol24() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full z-[1]" data-name="div.col">
      <DivDividerMargin />
      <DivUserRow0Margin />
      <DivAutosizerContainer />
    </div>
  );
}

function DivCol25() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-[810px] relative w-full" data-name="div.col">
      <div className="min-w-[inherit] overflow-auto size-full">
        <div className="content-stretch flex flex-col isolate items-start min-w-[inherit] pr-[40px] relative size-full">
          <DivRow9 />
          <DivCol24 />
        </div>
      </div>
    </div>
  );
}

function DivPanel() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative rounded-[4px] w-full" data-name="div.panel">
      <DivCol25 />
    </div>
  );
}

function DivCol26() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative z-[1]" data-name="div.col">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[8px] relative size-full">
          <DivPanel />
        </div>
      </div>
    </div>
  );
}

function DivRow31() {
  return (
    <div className="bg-white content-stretch flex flex-wrap gap-[0px_6px] h-[1064.48px] isolate items-start pb-[24px] relative shrink-0 w-full" data-name="div.row">
      <DivSidebarGrandParent />
      <DivCol26 />
    </div>
  );
}

function DivContainerFluid() {
  return (
    <div className="content-stretch flex flex-col h-[1186.5px] items-start relative shrink-0 w-full" data-name="div.container-fluid">
      <DivSchedulerHeader />
      <DivRow31 />
    </div>
  );
}

function DivMainContent() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[55.99px]" data-name="div#main-content">
      <DivRipplingTopBanner />
      <DivContainerFluid />
    </div>
  );
}

function Icon61() {
  return (
    <div className="h-[22.5px] relative w-[23.02px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.02 22.5">
        <g id="Icon">
          <path d={svgPaths.p3c202260} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore61() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[22.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon61 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon20() {
  return (
    <div className="content-stretch flex flex-col h-[22.99px] items-center relative shrink-0 w-[23.02px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore61 />
    </div>
  );
}

function SpanCalloutCount() {
  return (
    <div className="absolute bg-[#c33] content-stretch flex flex-col items-center left-[25.99px] min-w-[20px] px-[6.82px] py-[1.5px] rounded-[30px] top-[7.99px]" data-name="span.callout-count">
      <div aria-hidden="true" className="absolute border border-[#333] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white">
        <p className="css-ew64yg leading-[16px]">2</p>
      </div>
    </div>
  );
}

function ButtonNotificationsBell() {
  return (
    <div className="content-stretch flex h-full items-center px-[20px] relative shrink-0 w-[60px]" data-name="button.notifications-bell">
      <IWiwIcon20 />
      <SpanCalloutCount />
    </div>
  );
}

function Icon62() {
  return (
    <div className="relative size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p2c438880} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore62() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[18px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon62 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon21() {
  return (
    <div className="content-stretch flex flex-col items-center mr-[-0.01px] pb-[3.63px] pt-[1.5px] relative shrink-0 size-[23.13px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore62 />
    </div>
  );
}

function SpanNavItemLabel() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[10px] pb-[0.99px] top-[-1px]" data-name="span.nav-item-label">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#bbb] text-[14px] text-center uppercase">
        <p className="css-ew64yg leading-[20px]">Dashboard</p>
      </div>
    </div>
  );
}

function SpanNavItemLabelMargin() {
  return (
    <div className="h-[19.99px] mr-[-0.01px] relative shrink-0 w-[85.82px]" data-name="span.nav-item-label:margin">
      <SpanNavItemLabel />
    </div>
  );
}

function ANavItemLink() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px pl-[20px] pr-[20.01px] py-[18px] relative" data-name="a.nav-item-link">
      <IWiwIcon21 />
      <SpanNavItemLabelMargin />
    </div>
  );
}

function LiNavItem() {
  return (
    <div className="content-stretch flex flex-col h-[55.99px] items-start justify-center relative shrink-0" data-name="li.nav-item">
      <ANavItemLink />
    </div>
  );
}

function Icon63() {
  return (
    <div className="relative size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p2dc9af00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore63() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[18px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon63 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon22() {
  return (
    <div className="content-stretch flex flex-col items-center mr-[-0.01px] pb-[3.63px] pt-[1.5px] relative shrink-0 size-[23.13px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore63 />
    </div>
  );
}

function SpanNavItemLabel1() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[10px] pb-[0.99px] top-[-1px]" data-name="span.nav-item-label">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white uppercase">
        <p className="css-ew64yg leading-[20px] text-[14px]">Scheduler</p>
      </div>
    </div>
  );
}

function SpanNavItemLabelMargin1() {
  return (
    <div className="h-[19.99px] mr-[-0.01px] relative shrink-0 w-[83.27px]" data-name="span.nav-item-label:margin">
      <SpanNavItemLabel1 />
    </div>
  );
}

function ANavItemLink1() {
  return (
    <div className="bg-[#222] content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px pl-[20px] pr-[20.01px] py-[18px] relative" data-name="a.nav-item-link">
      <IWiwIcon22 />
      <SpanNavItemLabelMargin1 />
    </div>
  );
}

function LiNavItem1() {
  return (
    <div className="content-stretch flex flex-col h-[55.99px] items-start justify-center relative shrink-0" data-name="li.nav-item">
      <ANavItemLink1 />
    </div>
  );
}

function Icon64() {
  return (
    <div className="relative size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.pe95dd00} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore64() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[18px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon64 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon23() {
  return (
    <div className="content-stretch flex flex-col items-center mr-[-0.01px] pb-[3.63px] pt-[1.5px] relative shrink-0 size-[23.13px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore64 />
    </div>
  );
}

function SpanNavItemLabel2() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[10px] pb-[0.99px] top-[-1px]" data-name="span.nav-item-label">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#bbb] text-[14px] text-center uppercase">
        <p className="css-ew64yg leading-[20px]">Attendance</p>
      </div>
    </div>
  );
}

function SpanNavItemLabelMargin2() {
  return (
    <div className="h-[19.99px] mr-[-0.01px] relative shrink-0 w-[90.11px]" data-name="span.nav-item-label:margin">
      <SpanNavItemLabel2 />
    </div>
  );
}

function ANavItemLink2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px pl-[20px] pr-[20.01px] py-[18px] relative" data-name="a.nav-item-link">
      <IWiwIcon23 />
      <SpanNavItemLabelMargin2 />
    </div>
  );
}

function LiNavItem2() {
  return (
    <div className="content-stretch flex flex-col h-[55.99px] items-start justify-center relative shrink-0" data-name="li.nav-item">
      <ANavItemLink2 />
    </div>
  );
}

function Icon65() {
  return (
    <div className="relative size-[18px]" data-name="Icon">
      <div className="absolute inset-[-0.06%_-0.06%_0_-0.06%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0218 18.0109">
          <g id="Icon">
            <path d={svgPaths.p8bba80} fill="var(--fill-0, #BBBBBB)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore65() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[18px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon65 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon24() {
  return (
    <div className="content-stretch flex flex-col items-center mr-[-0.01px] pb-[3.63px] pt-[1.5px] relative shrink-0 size-[23.13px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore65 />
    </div>
  );
}

function SpanNavItemLabel3() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[10px] pb-[0.99px] top-[-1px]" data-name="span.nav-item-label">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#bbb] text-[14px] text-center uppercase">
        <p className="css-ew64yg leading-[20px]">WorkChat</p>
      </div>
    </div>
  );
}

function SpanNavItemLabelMargin3() {
  return (
    <div className="h-[19.99px] mr-[-0.01px] relative shrink-0 w-[78.79px]" data-name="span.nav-item-label:margin">
      <SpanNavItemLabel3 />
    </div>
  );
}

function ANavItemLink3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px pl-[20px] pr-[20.01px] py-[18px] relative" data-name="a.nav-item-link">
      <IWiwIcon24 />
      <SpanNavItemLabelMargin3 />
    </div>
  );
}

function LiNavItem3() {
  return (
    <div className="content-stretch flex flex-col h-[55.99px] items-start justify-center relative shrink-0" data-name="li.nav-item">
      <ANavItemLink3 />
    </div>
  );
}

function Icon66() {
  return (
    <div className="relative size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p2dcb400} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore66() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[18px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon66 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon25() {
  return (
    <div className="content-stretch flex flex-col items-center mr-[-0.01px] pb-[3.63px] pt-[1.5px] relative shrink-0 size-[23.13px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore66 />
    </div>
  );
}

function SpanNavItemLabel4() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[10px] pb-[0.99px] top-[-1px]" data-name="span.nav-item-label">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#bbb] text-[14px] text-center uppercase">
        <p className="css-ew64yg leading-[20px]">Reports</p>
      </div>
    </div>
  );
}

function SpanNavItemLabelMargin4() {
  return (
    <div className="h-[19.99px] mr-[-0.01px] relative shrink-0 w-[66.3px]" data-name="span.nav-item-label:margin">
      <SpanNavItemLabel4 />
    </div>
  );
}

function ANavItemLink4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px pl-[20px] pr-[20.01px] py-[18px] relative" data-name="a.nav-item-link">
      <IWiwIcon25 />
      <SpanNavItemLabelMargin4 />
    </div>
  );
}

function LiNavItem4() {
  return (
    <div className="content-stretch flex flex-col h-[55.99px] items-start justify-center relative shrink-0" data-name="li.nav-item">
      <ANavItemLink4 />
    </div>
  );
}

function DivButtonContents22() {
  return (
    <div className="relative shrink-0" data-name="div.button-contents">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pl-[15.68px] pr-[15.7px] relative">
        <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white uppercase">
          <p className="css-ew64yg mb-0">days left on</p>
          <p className="css-ew64yg">trial</p>
        </div>
      </div>
    </div>
  );
}

function ButtonBtn9() {
  return (
    <div className="bg-[#333] content-stretch flex flex-col items-start min-w-[110px] pb-[5.48px] pt-[4.485px] px-[9.5px] relative rounded-[3.2px] shrink-0" data-name="button.btn">
      <div aria-hidden="true" className="absolute border border-[#c59a27] border-solid inset-0 pointer-events-none rounded-[3.2px]" />
      <DivButtonContents22 />
    </div>
  );
}

function ABtn() {
  return (
    <div className="absolute bg-[#c59a27] content-stretch flex flex-col items-center left-[0.52px] opacity-0 pb-[5.5px] pt-[4.48px] px-[9.5px] rounded-[3.2px] top-[22.99px] w-[121.99px]" data-name="a.btn">
      <div aria-hidden="true" className="absolute border border-[#c59a27] border-solid inset-0 pointer-events-none rounded-[3.2px]" />
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white uppercase">
        <p className="css-ew64yg leading-[16px]">Upgrade Today</p>
      </div>
    </div>
  );
}

function Ins() {
  return (
    <div className="absolute bg-[#c59a27] h-[19.99px] left-[-13.99px] rounded-[10px] top-[9px] w-[24px]" data-name="ins">
      <div className="content-stretch flex flex-col items-center overflow-clip p-[1.5px] relative rounded-[inherit] size-full">
        <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white">
          <p className="css-ew64yg leading-[16px]">13</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#333] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function DivCountDown() {
  return (
    <div className="content-stretch flex items-center justify-end pr-[20px] pt-[15px] relative shrink-0 w-[142.5px]" data-name="div.count-down">
      <ButtonBtn9 />
      <ABtn />
      <Ins />
    </div>
  );
}

function LiNavbarBulletinBoard() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start justify-end min-h-px min-w-px relative self-stretch" data-name="li.navbar-bulletin-board">
      <DivCountDown />
    </div>
  );
}

function Icon67() {
  return (
    <div className="relative size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p7d0e500} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore67() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[18px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon67 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon26() {
  return (
    <div className="content-stretch flex flex-col h-[19.5px] items-center pt-[1.5px] relative shrink-0 w-[23.13px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore67 />
    </div>
  );
}

function Icon68() {
  return (
    <div className="h-[13.49px] relative w-[14.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.01 13.4904">
        <g id="Icon">
          <path d={svgPaths.p2be8600} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore68() {
  return (
    <div className="content-stretch flex flex-col h-[21.68px] items-start pb-[5.18px] pt-[3px] relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon68 />
        </div>
      </div>
    </div>
  );
}

function SpanH2DRemoveBeforeMargin() {
  return (
    <div className="content-stretch flex flex-col h-[21.68px] items-start pl-[3px] relative shrink-0 w-[16.99px]" data-name="span.__h2d-remove-before:margin">
      <SpanH2DRemoveBefore68 />
    </div>
  );
}

function ButtonMenuToggleDropdown() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[0.03px] items-end min-h-px min-w-px px-[20px] py-[18px] relative" data-name="button menu.toggle-dropdown">
      <IWiwIcon26 />
      <SpanH2DRemoveBeforeMargin />
    </div>
  );
}

function LiNavItem5() {
  return (
    <div className="content-stretch flex flex-col h-[55.99px] items-start justify-center relative shrink-0" data-name="li.nav-item">
      <ButtonMenuToggleDropdown />
    </div>
  );
}

function Icon69() {
  return (
    <div className="relative size-[18px]" data-name="Icon">
      <div className="absolute inset-[0_-0.1%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0343 18">
          <g id="Icon">
            <path d={svgPaths.p13bd9c00} fill="var(--fill-0, #BBBBBB)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore69() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[18px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon69 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon27() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[3.63px] pt-[1.5px] relative shrink-0 size-[23.13px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore69 />
    </div>
  );
}

function Icon70() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5">
        <g id="Icon">
          <path d={svgPaths.p8015200} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore70() {
  return (
    <div className="content-stretch flex flex-col h-[21.68px] items-start pb-[5.18px] pt-[3px] relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon70 />
        </div>
      </div>
    </div>
  );
}

function SpanH2DRemoveBeforeMargin1() {
  return (
    <div className="content-stretch flex flex-col h-[21.68px] items-start pl-[3px] relative shrink-0 w-[16.99px]" data-name="span.__h2d-remove-before:margin">
      <SpanH2DRemoveBefore70 />
    </div>
  );
}

function ButtonMenuAppSettingsMenu() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[0.03px] items-center min-h-px min-w-px px-[20px] py-[18px] relative" data-name="button menu#app-settings-menu">
      <IWiwIcon27 />
      <SpanH2DRemoveBeforeMargin1 />
    </div>
  );
}

function LiNavItem6() {
  return (
    <div className="content-stretch flex flex-col h-[55.99px] items-start justify-center relative shrink-0" data-name="li.nav-item">
      <ButtonMenuAppSettingsMenu />
    </div>
  );
}

function Icon71() {
  return (
    <div className="relative size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p1e7aeb80} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore71() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[18px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon71 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon28() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[3.63px] pt-[1.5px] relative shrink-0 size-[23.13px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore71 />
    </div>
  );
}

function Icon72() {
  return (
    <div className="h-[13.5px] relative w-[14.02px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.02 13.5">
        <g id="Icon">
          <path d={svgPaths.p8015200} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore72() {
  return (
    <div className="content-stretch flex flex-col h-[21.68px] items-start pb-[5.18px] pt-[3px] relative shrink-0 w-[13.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon72 />
        </div>
      </div>
    </div>
  );
}

function SpanH2DRemoveBeforeMargin2() {
  return (
    <div className="content-stretch flex flex-col h-[21.68px] items-start pl-[3px] relative shrink-0 w-[16.99px]" data-name="span.__h2d-remove-before:margin">
      <SpanH2DRemoveBefore72 />
    </div>
  );
}

function ButtonMenuToggleDropdown1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[0.02px] items-center min-h-px min-w-px px-[20px] py-[18px] relative" data-name="button menu.toggle-dropdown">
      <IWiwIcon28 />
      <SpanH2DRemoveBeforeMargin2 />
    </div>
  );
}

function LiNavItem7() {
  return (
    <div className="content-stretch flex flex-col h-[55.99px] items-start justify-center relative shrink-0" data-name="li.nav-item">
      <ButtonMenuToggleDropdown1 />
    </div>
  );
}

function MenuAvatar() {
  return (
    <div className="mr-[-0.01px] relative shrink-0 size-[24px]" data-name="menu-avatar">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAvatar} />
      </div>
    </div>
  );
}

function SpanNavItemLabel5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-center max-w-[50px] min-h-px min-w-px overflow-clip relative" data-name="span.nav-item-label">
      <div className="css-g0mm18 flex flex-col font-['Source_Sans_Pro:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#bbb] text-[14px] text-center">
        <p className="css-ew64yg leading-[24px]">Wei</p>
      </div>
    </div>
  );
}

function SpanNavItemLabelMargin5() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center max-w-[60px] mr-[-0.01px] pl-[10px] relative self-stretch shrink-0" data-name="span.nav-item-label:margin">
      <SpanNavItemLabel5 />
    </div>
  );
}

function Abbr() {
  return (
    <div className="content-stretch flex items-start pr-[0.01px] relative shrink-0 w-full" data-name="abbr">
      <MenuAvatar />
      <SpanNavItemLabelMargin5 />
    </div>
  );
}

function Span13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 z-[2]" data-name="span">
      <Abbr />
    </div>
  );
}

function Icon73() {
  return (
    <div className="relative size-[15px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d={svgPaths.p13494780} fill="var(--fill-0, #BBBBBB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SpanH2DRemoveBefore73() {
  return (
    <div className="content-stretch flex flex-col h-[23.25px] items-start pb-[5.25px] pt-[3px] relative shrink-0 w-[15px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon73 />
        </div>
      </div>
    </div>
  );
}

function SpanH2DRemoveBeforeMargin3() {
  return (
    <div className="content-stretch flex flex-col h-[26.25px] items-start pl-[6px] pt-[3px] relative shrink-0 w-[21px] z-[1]" data-name="span.__h2d-remove-before:margin">
      <SpanH2DRemoveBefore73 />
    </div>
  );
}

function ButtonMenuMantineMj49Nns2JTarget() {
  return (
    <div className="content-stretch flex flex-[1_0_0] isolate items-center min-h-px min-w-px pl-[43.05px] pr-[19.99px] py-[18px] relative w-[139.99px]" data-name="button menu#mantine-mj49nns2j-target">
      <Span13 />
      <SpanH2DRemoveBeforeMargin3 />
    </div>
  );
}

function LiNavItem8() {
  return (
    <div className="content-stretch flex flex-col h-[55.99px] items-start justify-center relative shrink-0" data-name="li.nav-item">
      <ButtonMenuMantineMj49Nns2JTarget />
    </div>
  );
}

function UlNavbarNav() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative" data-name="ul.navbar-nav">
      <LiNavItem />
      <LiNavItem1 />
      <LiNavItem2 />
      <LiNavItem3 />
      <LiNavItem4 />
      <LiNavbarBulletinBoard />
      <LiNavItem5 />
      <LiNavItem6 />
      <LiNavItem7 />
      <LiNavItem8 />
    </div>
  );
}

function DivNavbarSupportedContent() {
  return (
    <div className="bg-[#333] content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px relative" data-name="div#navbarSupportedContent">
      <UlNavbarNav />
    </div>
  );
}

function NavMainHeader() {
  return (
    <div className="absolute bg-[#333] content-stretch flex h-[55.99px] items-center left-0 right-0 top-0" data-name="nav#main-header">
      <ButtonNotificationsBell />
      <DivNavbarSupportedContent />
    </div>
  );
}

function DivContent() {
  return (
    <div className="h-[1315.92px] relative shrink-0 w-full" data-name="div#content">
      <DivRow />
      <DivMainContent />
      <NavMainHeader />
    </div>
  );
}

function Frame10() {
  return (
    <div className="h-[9.984px] relative shrink-0 w-[31.99px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.9907 9.98369">
        <g id="Frame">
          <path d={svgPaths.p19c0d700} fill="var(--fill-0, #4F49F3)" id="Vector" />
          <path d={svgPaths.p6258e30} fill="var(--fill-0, #4F49F3)" id="Vector_2" />
          <path d={svgPaths.p41a9600} fill="var(--fill-0, #4F49F3)" id="Vector_3" />
          <path d={svgPaths.p32d5a000} fill="var(--fill-0, #4F49F3)" id="Vector_4" />
          <path d={svgPaths.p1a8c3f00} fill="var(--fill-0, #4F49F3)" id="Vector_5" />
          <path d={svgPaths.p2b809280} fill="var(--fill-0, #4F49F3)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function DivHundredxFloatingBtnLogo() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex h-[36px] items-center justify-center left-[1.5px] px-[5px] top-1/2 w-[42px]" data-name="div.hundredx-floating-btn-logo">
      <Frame10 />
    </div>
  );
}

function DivHundredxFloatingBtnDotsRow() {
  return (
    <div className="content-stretch flex gap-[3.01px] items-start relative shrink-0" data-name="div.hundredx-floating-btn-dots-row">
      <div className="bg-[#6b7280] rounded-[1.99px] shrink-0 size-[3.98px]" data-name="div.hundredx-floating-btn-dot" />
      <div className="bg-[#6b7280] rounded-[1.99px] shrink-0 size-[3.98px]" data-name="div.hundredx-floating-btn-dot" />
    </div>
  );
}

function DivHundredxFloatingBtnDots() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[3px] items-center justify-center left-[44.48px] opacity-0 px-[8px] top-1/2" data-name="div.hundredx-floating-btn-dots">
      {[...Array(3).keys()].map((_, i) => (
        <DivHundredxFloatingBtnDotsRow key={i} />
      ))}
    </div>
  );
}

function ButtonHundredxFloatingToggle() {
  return (
    <div className="absolute bg-white bottom-[263.51px] h-[36px] right-0 rounded-bl-[8px] rounded-tl-[8px] w-[51.98px]" data-name="button#hundredx-floating-toggle">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <DivHundredxFloatingBtnLogo />
        <div className="-translate-y-1/2 absolute bg-[#e5e7eb] h-[24px] left-[43.5px] opacity-0 top-1/2 w-[0.98px]" data-name="div.hundredx-floating-btn-separator" />
        <DivHundredxFloatingBtnDots />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[1.5px] border-l-[1.5px] border-solid border-t-[1.5px] inset-0 pointer-events-none rounded-bl-[8px] rounded-tl-[8px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function ButtonBhq() {
  return (
    <div className="bg-[#2a8712] content-stretch flex items-start pb-[10.64px] pt-[8.48px] px-[15px] relative rounded-tl-[3px] rounded-tr-[3px] shadow-[0px_0px_8px_0px_rgba(0,0,0,0.25)] shrink-0" data-name="button._bhq21">
      <div className="css-g0mm18 flex flex-col font-['Noto_Sans:Display_Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[13px] text-white" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="css-ew64yg leading-[20.15px]">Need Help?</p>
      </div>
    </div>
  );
}

function Div1G6Cj() {
  return (
    <div className="content-stretch flex flex-col items-start relative" data-name="div._1g6cj">
      <ButtonBhq />
    </div>
  );
}

function Icon74() {
  return (
    <div className="h-[19.5px] relative w-[20.02px]" data-name="Icon">
      <div className="absolute inset-[0_0_-0.06%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.02 19.5118">
          <g id="Icon">
            <path d={svgPaths.p15915a50} fill="var(--fill-0, white)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SpanH2DRemoveBefore74() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[19.99px]" data-name="span.__h2d-remove-before">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Icon74 />
        </div>
      </div>
    </div>
  );
}

function IWiwIcon29() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[4.22px] pl-[3px] pt-[1.5px] relative shrink-0 size-[25.71px]" data-name="i.wiw-icon">
      <SpanH2DRemoveBefore74 />
    </div>
  );
}

function DivSupportButton() {
  return (
    <div className="absolute bg-[#2a8712] content-stretch flex items-center justify-center right-0 rounded-bl-[3px] rounded-tl-[3px] shadow-[0px_0px_8px_0px_rgba(0,0,0,0.25)] size-[39.98px] top-[723.75px]" data-name="div.support-button">
      <IWiwIcon29 />
    </div>
  );
}

function Div147Ki() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="div._147ki">
      <div className="css-g0mm18 flex flex-col font-['Noto_Sans:Display_Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="css-ew64yg leading-[14px]">Help Center</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="relative shrink-0 size-[13.99px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.99 13.99">
        <g id="Group">
          <path d={svgPaths.p13630e00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p119d6f00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1a980c00} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function DivTg3I() {
  return (
    <div className="absolute bottom-0 content-stretch flex flex-col items-start left-[22.99px] pl-[6.99px] pr-[15px] py-[18px] top-0" data-name="div._tg3i2">
      <Frame11 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 size-[13.99px]" data-name="Frame">
      <div className="absolute inset-[0_0_-0.17%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.99 14.0133">
          <g id="Frame">
            <path d={svgPaths.p26b81880} fill="var(--fill-0, white)" id="Vector" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function DivIr0Vf() {
  return (
    <div className="absolute bottom-0 content-stretch flex flex-col items-start px-[15px] py-[18px] right-[15px] top-0" data-name="div._ir0vf">
      <Frame12 />
    </div>
  );
}

function Div45R9Y() {
  return (
    <div className="bg-[#2a8712] relative shrink-0 w-full" data-name="div._45r9y">
      <div className="content-stretch flex flex-col items-start px-[30px] py-[18px] relative w-full">
        <Div147Ki />
        <DivTg3I />
        <DivIr0Vf />
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0 size-[13.99px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.99 13.99">
        <g id="Frame">
          <path d={svgPaths.p19f40e00} fill="var(--fill-0, #607D8B)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Span10B1R() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center pl-[20px] relative rounded-bl-[4px] rounded-tl-[4px] self-stretch shrink-0" data-name="span._10b1r">
      <Frame13 />
    </div>
  );
}

function Search() {
  return <div className="bg-white flex-[1_0_0] min-h-px min-w-px rounded-br-[4px] rounded-tr-[4px] self-stretch" data-name="Search" />;
}

function DivElevIoPlacebo() {
  return (
    <div className="content-stretch flex items-start min-h-[50.34000015258789px] relative shrink-0 w-full" data-name="div#_elev_io_placebo">
      <Span10B1R />
      <Search />
    </div>
  );
}

function Div8Vnd() {
  return (
    <div className="bg-[#f3f5f7] relative shrink-0 w-full" data-name="div._8vnd0">
      <div className="content-stretch flex flex-col items-start px-[30px] py-[25px] relative w-full">
        <DivElevIoPlacebo />
      </div>
    </div>
  );
}

function Div1Mb2J() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div._1mb2j">
      <Div45R9Y />
      <Div8Vnd />
    </div>
  );
}

function Frame14() {
  return (
    <div className="relative shrink-0 size-[19.99px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.99 19.99">
        <g id="Frame">
          <path d={svgPaths.p6ea340} fill="var(--fill-0, #595C5F)" id="Vector" />
          <path d={svgPaths.p23532200} fill="var(--fill-0, #595C5F)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function DivD9Ggd() {
  return (
    <div className="bg-white content-stretch flex items-start p-[15px] relative rounded-[3px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="div._d9ggd">
      <Frame14 />
    </div>
  );
}

function Div1Bt1K() {
  return (
    <div className="h-[14.27px] overflow-clip relative shrink-0 w-full" data-name="div._1bt1k">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Noto_Sans:Display_Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] left-[calc(50%+0.18px)] text-[#595c5f] text-[11px] text-center top-[6px] w-[51.326px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="css-4hzbpn leading-[14.3px]">View Help</p>
      </div>
    </div>
  );
}

function Div4Fjpa() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.99px] inset-[0_274.01px_102.26px_0] items-center max-w-[136.99986267089844px]" data-name="div._4fjpa">
      <DivD9Ggd />
      <Div1Bt1K />
    </div>
  );
}

function Frame15() {
  return (
    <div className="relative shrink-0 size-[19.99px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.99 19.99">
        <g id="Frame">
          <path d={svgPaths.p3bc0b4f0} fill="var(--fill-0, #595C5F)" id="Vector" />
          <path d={svgPaths.p39e2ac00} fill="var(--fill-0, #595C5F)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function DivD9Ggd1() {
  return (
    <div className="bg-white content-stretch flex items-start p-[15px] relative rounded-[3px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="div._d9ggd">
      <Frame15 />
    </div>
  );
}

function Div1Bt1K1() {
  return (
    <div className="h-[14.27px] overflow-clip relative shrink-0 w-full" data-name="div._1bt1k">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Noto_Sans:Display_Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] left-[calc(50%+0.17px)] text-[#595c5f] text-[11px] text-center top-[6px] w-[79.041px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="css-4hzbpn leading-[14.3px]">Submit a Ticket</p>
      </div>
    </div>
  );
}

function Div4Fjpa1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.99px] inset-[0_137.02px_102.26px_136.99px] items-center max-w-[136.99986267089844px]" data-name="div._4fjpa">
      <DivD9Ggd1 />
      <Div1Bt1K1 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p3a7d0900} fill="var(--fill-0, #595C5F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DivD9Ggd2() {
  return (
    <div className="bg-white content-stretch flex items-start p-[15px] relative rounded-[3px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="div._d9ggd">
      <Frame16 />
    </div>
  );
}

function Div1Bt1K2() {
  return (
    <div className="h-[14.27px] overflow-clip relative shrink-0 w-full" data-name="div._1bt1k">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Noto_Sans:Display_Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] left-[calc(50%+0.2px)] text-[#595c5f] text-[11px] text-center top-[6px] w-[120.456px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="css-4hzbpn leading-[14.3px]">Chat With When I Work</p>
      </div>
    </div>
  );
}

function Div4Fjpa2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.99px] inset-[0_0.02px_102.26px_273.98px] items-center max-w-[136.99986267089844px]" data-name="div._4fjpa">
      <DivD9Ggd2 />
      <Div1Bt1K2 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="relative shrink-0 size-[19.99px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.99 19.99">
        <g id="Frame">
          <path d={svgPaths.p28863c00} fill="var(--fill-0, #595C5F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DivD9Ggd3() {
  return (
    <div className="bg-white content-stretch flex items-start p-[15px] relative rounded-[3px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="div._d9ggd">
      <Frame17 />
    </div>
  );
}

function Div1Bt1K3() {
  return (
    <div className="h-[14.27px] overflow-clip relative shrink-0 w-full" data-name="div._1bt1k">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Noto_Sans:Display_Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] left-[calc(50%+0.16px)] text-[#595c5f] text-[11px] text-center top-[6px] w-[80.313px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="css-4hzbpn leading-[14.3px]">Training Center</p>
      </div>
    </div>
  );
}

function Div4Fjpa3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[7.99px] items-center max-w-[136.99986267089844px] min-h-px min-w-px relative w-full" data-name="div._4fjpa">
      <DivD9Ggd3 />
      <Div1Bt1K3 />
    </div>
  );
}

function Div4FjpaMargin() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[72.25px_274.01px_0_0] items-start justify-center max-w-[136.99986267089844px] pt-[30px]" data-name="div._4fjpa:margin">
      <Div4Fjpa3 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="relative shrink-0 size-[19.99px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.99 19.99">
        <g id="Frame">
          <path d={svgPaths.p1b425f00} fill="var(--fill-0, #595C5F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DivD9Ggd4() {
  return (
    <div className="bg-white content-stretch flex items-start p-[15px] relative rounded-[3px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="div._d9ggd">
      <Frame18 />
    </div>
  );
}

function Div1Bt1K4() {
  return (
    <div className="h-[14.27px] overflow-clip relative shrink-0 w-full" data-name="div._1bt1k">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Noto_Sans:Display_Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] left-[calc(50%+0.17px)] text-[#595c5f] text-[11px] text-center top-[6px] w-[49.049px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="css-4hzbpn leading-[14.3px]">Webinars</p>
      </div>
    </div>
  );
}

function Div4Fjpa4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[7.99px] items-center max-w-[136.99986267089844px] min-h-px min-w-px relative w-full" data-name="div._4fjpa">
      <DivD9Ggd4 />
      <Div1Bt1K4 />
    </div>
  );
}

function Div4FjpaMargin1() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[72.25px_137.02px_0_136.99px] items-start justify-center max-w-[136.99986267089844px] pt-[30px]" data-name="div._4fjpa:margin">
      <Div4Fjpa4 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.pddf5d80} fill="var(--fill-0, #595C5F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function DivD9Ggd5() {
  return (
    <div className="bg-white content-stretch flex items-start p-[15px] relative rounded-[3px] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="div._d9ggd">
      <Frame19 />
    </div>
  );
}

function Div1Bt1K5() {
  return (
    <div className="h-[14.27px] overflow-clip relative shrink-0 w-full" data-name="div._1bt1k">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Noto_Sans:Display_Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] left-[calc(50%-1.11px)] text-[#595c5f] text-[11px] text-center top-[6px] w-[124.773px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
        <p className="css-4hzbpn leading-[14.3px]">Share Your When I Wo…</p>
      </div>
    </div>
  );
}

function Div4Fjpa5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[7.99px] items-center max-w-[137px] min-h-px min-w-px relative w-full" data-name="div._4fjpa">
      <DivD9Ggd5 />
      <Div1Bt1K5 />
    </div>
  );
}

function Div4FjpaMargin2() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[72.25px_0.02px_0_273.98px] items-start justify-center max-w-[136.99986267089844px] pt-[30px]" data-name="div._4fjpa:margin">
      <Div4Fjpa5 />
    </div>
  );
}

function Div2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="div">
      <Div4Fjpa />
      <Div4Fjpa1 />
      <Div4Fjpa2 />
      <Div4FjpaMargin />
      <Div4FjpaMargin1 />
      <Div4FjpaMargin2 />
    </div>
  );
}

function DivCnzpc() {
  return (
    <div className="relative shrink-0 w-full" data-name="div._cnzpc">
      <div className="flex flex-row justify-center overflow-x-clip overflow-y-auto size-full">
        <div className="content-stretch flex items-start justify-center pb-[30px] pt-[5px] px-[30px] relative w-full">
          <Div2 />
        </div>
      </div>
    </div>
  );
}

function DivElevIo() {
  return (
    <div className="bg-[#f3f5f7] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[471px]" data-name="div#_elev_io">
      <DivCnzpc />
    </div>
  );
}

function DivVl1Mm() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-auto pb-[955.69px] relative shrink-0 w-full" data-name="div._vl1mm">
      <DivElevIo />
      <div className="absolute bg-white inset-[210px_9px_0_0]" data-name="div._1mpem" />
    </div>
  );
}

function Div1A5O() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div._1a5o2">
      <Div1Mb2J />
      <DivVl1Mm />
    </div>
  );
}

function DivIw3Lm() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] bottom-[0.38px] content-stretch flex flex-col items-start justify-center max-w-[2880px] opacity-0 overflow-clip right-[-480px] shadow-[-3px_0px_15px_0px_rgba(0,0,0,0.25)] top-0 w-[480px]" data-name="div._iw3lm">
      <Div1A5O />
    </div>
  );
}

export default function Component2880WDefault() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="2880w default" style={{ backgroundImage: "linear-gradient(90deg, rgb(238, 238, 238) 0%, rgb(238, 238, 238) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <ButtonHundredxFloatingToggle />
      <div className="absolute flex h-[96px] items-center justify-center right-0 top-[612.21px] w-[40.12px]" style={{ "--transform-inner-width": "84.390625", "--transform-inner-height": "2037" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <Div1G6Cj />
        </div>
      </div>
      <DivSupportButton />
      <DivIw3Lm />
      <DivContent />
    </div>
  );
}