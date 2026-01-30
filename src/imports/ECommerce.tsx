import svgPaths from "./svg-hy22bu1rr3";

function StarFilled() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Star Filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_3479)" id="Star Filled">
          <mask height="16" id="mask0_1_3479" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="17" x="-1" y="0">
            <path d={svgPaths.p2bbf7200} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3479)">
            <rect fill="var(--fill-0, #1F2024)" height="16" id="Fill" width="16" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3479">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="bg-[#e8e9f1] content-stretch flex flex-col items-start p-[16px] relative rounded-[16px] shrink-0" data-name="Icon">
      <StarFilled />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[normal] not-italic p-[10px] relative shrink-0">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#8f9098] text-[8px] tracking-[0.8px] uppercase">Templates</p>
      <p className="font-['Inter:Black',sans-serif] font-black relative shrink-0 text-[#1f2024] text-[24px] tracking-[0.24px]">E-commerce</p>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Title">
      <Icon />
      <Frame8 />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-[#f8f9fe] content-stretch flex flex-col items-start left-0 p-[32px] right-0 top-0" data-name="Header">
      <Title />
    </div>
  );
}

function Search() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Search">
          <mask height="20" id="mask0_1_3475" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <path clipRule="evenodd" d={svgPaths.p177b1e00} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3475)">
            <rect fill="var(--fill-0, #2F3036)" height="20" id="Fill" width="20" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function HeartOutlined() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Heart Outlined">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Heart Outlined">
          <mask height="22" id="mask0_1_3501" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="1">
            <path clipRule="evenodd" d={svgPaths.p2677e500} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3501)">
            <rect fill="var(--fill-0, #1F2024)" height="24" id="Fill" width="24" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ShoppingBagOutlined() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Shopping Bag Outlined">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Shopping Bag Outlined">
          <mask height="24" id="mask0_1_3422" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="2" y="0">
            <g id="Shape">
              <path clipRule="evenodd" d={svgPaths.p1e9f4000} fill="var(--fill-0, #006FFD)" fillRule="evenodd" />
              <path clipRule="evenodd" d={svgPaths.p20e71380} fill="var(--fill-0, #006FFD)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3422)">
            <rect fill="var(--fill-0, #1F2024)" height="24" id="Fill" width="24" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function RightOptions() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Right Options">
      <HeartOutlined />
      <ShoppingBagOutlined />
    </div>
  );
}

function Header1() {
  return (
    <div className="absolute bg-white content-stretch flex items-start justify-between left-[-0.04px] p-[24px] right-[0.04px] top-[35.41px]" data-name="Header">
      <Search />
      <RightOptions />
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute bg-[#006ffd] content-stretch flex flex-col items-center justify-center left-[338.96px] p-[6px] rounded-[20px] size-[18px] top-[73.03px]" data-name="Badge">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[10px] text-center text-white tracking-[0.5px] uppercase">9</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_3459)" id="Icon">
          <mask height="20" id="mask0_1_3459" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <path d={svgPaths.p163e0000} fill="var(--fill-0, black)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3459)">
            <rect fill="var(--fill-0, #006FFD)" height="20" id="Fill" width="20" y="-0.00109863" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3459">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Tab() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-h-px min-w-px relative" data-name="Tab 1">
      <Icon1 />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[10px] text-center">Explore</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <mask height="18" id="mask0_1_3438" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="18" x="1" y="1">
            <path d={svgPaths.p30319e00} fill="var(--fill-0, black)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3438)">
            <rect fill="var(--fill-0, #D4D6DD)" height="20" id="Fill" width="20" y="-0.00109863" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Tab1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-h-px min-w-px relative" data-name="Tab 2">
      <Icon2 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#71727a] text-[10px] text-center tracking-[0.15px]">Categories</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <mask height="18" id="mask0_1_3467" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="1">
            <path d={svgPaths.p5675300} fill="var(--fill-0, black)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3467)">
            <rect fill="var(--fill-0, #D4D6DD)" height="20" id="Fill" width="20" y="-0.00109863" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Tab2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-h-px min-w-px relative" data-name="Tab 3">
      <Icon3 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#71727a] text-[10px] text-center tracking-[0.15px]">Stores</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <mask height="20" id="mask0_1_3487" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="18" x="1" y="0">
            <g id="Shape">
              <path d={svgPaths.p23730000} fill="var(--fill-0, #006FFD)" />
              <path d={svgPaths.p169fe80} fill="var(--fill-0, #006FFD)" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3487)">
            <rect fill="var(--fill-0, #D4D6DD)" height="19.9995" id="Fill" width="19.9992" x="0.000488281" y="-0.00109863" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Tab3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-h-px min-w-px relative" data-name="Tab 4">
      <Icon4 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#71727a] text-[10px] text-center tracking-[0.15px]">Profile</p>
    </div>
  );
}

function TabBar() {
  return (
    <div className="absolute bg-white bottom-0 content-stretch flex gap-[4px] h-[88px] items-start left-0 pb-[32px] pt-[16px] px-[16px] right-0" data-name="Tab bar">
      <Tab />
      <Tab1 />
      <Tab2 />
      <Tab3 />
    </div>
  );
}

function Action() {
  return (
    <div className="absolute inset-[31.82%_80.37%_27.27%_5.31%] overflow-clip" data-name="Action">
      <p className="-translate-x-1/2 absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] left-[27px] not-italic text-[#1f2024] text-[15px] text-center top-[calc(50%-9px)] tracking-[-0.165px] w-[54px] whitespace-pre-wrap">9:41</p>
    </div>
  );
}

function Container() {
  return (
    <div className="-translate-y-1/2 absolute h-[14px] overflow-clip right-[14px] top-[calc(50%+1px)] w-[68px]" data-name="Container">
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-[41px] not-italic text-[#1f2024] text-[17px] top-[-3px]">􀛨</p>
      <div className="absolute inset-[11.43%_74.12%_12.14%_0.74%]" data-name="Signal">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.0996 10.7002">
          <path d={svgPaths.p29961000} fill="var(--fill-0, #1F2024)" id="Signal" />
        </svg>
      </div>
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-[21px] not-italic text-[#1f2024] text-[14px] top-[-1px]">􀙇</p>
    </div>
  );
}

function IOsStatusBar() {
  return (
    <div className="absolute backdrop-blur-[20px] bg-white h-[44px] left-0 right-0 top-0" data-name="iOS / Status Bar">
      <Action />
      <Container />
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image1 />
    </div>
  );
}

function Dot() {
  return <div className="bg-[#1f2024] opacity-10 rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function Dot1() {
  return <div className="bg-[#006ffd] rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function Dot2() {
  return <div className="bg-[#1f2024] opacity-10 rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function Dot3() {
  return <div className="bg-[#1f2024] opacity-10 rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function Dot4() {
  return <div className="bg-[#1f2024] opacity-10 rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function PaginationDots() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[15.41px] content-stretch flex gap-[8px] items-center justify-center left-1/2" data-name="Pagination Dots">
      <Dot />
      <Dot1 />
      <Dot2 />
      <Dot3 />
      <Dot4 />
    </div>
  );
}

function Banner() {
  return (
    <div className="h-[214px] relative shrink-0 w-full" data-name="Banner">
      <Image />
      <PaginationDots />
    </div>
  );
}

function Header2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end justify-between leading-[normal] not-italic pl-[8px] relative w-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[14px] text-black">Perfect for you</p>
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#006ffd] text-[12px]">See more</p>
        </div>
      </div>
    </div>
  );
}

function Image3() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image2() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="h-[120px] relative shrink-0 w-full">
      <Image2 />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#1f2024] w-full whitespace-pre-wrap" data-name="Title">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[0.12px] w-full">Amazing T-shirt</p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14px] w-full">€ 12.00</p>
    </div>
  );
}

function Content() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Title1 />
      </div>
    </div>
  );
}

function VerticalCard() {
  return (
    <div className="bg-[#f8f9fe] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[200px]" data-name="Vertical Card">
      <Frame />
      <Content />
    </div>
  );
}

function Image5() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image4() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image5 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[120px] relative shrink-0 w-full">
      <Image4 />
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#1f2024] w-full whitespace-pre-wrap" data-name="Title">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[0.12px] w-full">Faboulous Pants</p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14px] w-full">€ 15.00</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Title2 />
      </div>
    </div>
  );
}

function VerticalCard1() {
  return (
    <div className="bg-[#f8f9fe] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[200px]" data-name="Vertical Card">
      <Frame1 />
      <Content1 />
    </div>
  );
}

function Image7() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image6() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image7 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[120px] relative shrink-0 w-full">
      <Image6 />
    </div>
  );
}

function Title3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#1f2024] w-full whitespace-pre-wrap" data-name="Title">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[0.12px] w-full">Amazing T-shirt</p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14px] w-full">€ 12.00</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Title3 />
      </div>
    </div>
  );
}

function VerticalCard2() {
  return (
    <div className="bg-[#f8f9fe] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[200px]" data-name="Vertical Card">
      <Frame2 />
      <Content2 />
    </div>
  );
}

function Image9() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image8() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image9 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[120px] relative shrink-0 w-full">
      <Image8 />
    </div>
  );
}

function Title4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#1f2024] w-full whitespace-pre-wrap" data-name="Title">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[0.12px] w-full">Faboulous Pants</p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14px] w-full">€ 15.00</p>
    </div>
  );
}

function Content3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Title4 />
      </div>
    </div>
  );
}

function VerticalCard3() {
  return (
    <div className="bg-[#f8f9fe] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[200px]" data-name="Vertical Card">
      <Frame3 />
      <Content3 />
    </div>
  );
}

function Products1() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Products">
      <VerticalCard />
      <VerticalCard1 />
      <VerticalCard2 />
      <VerticalCard3 />
    </div>
  );
}

function PerfectForYou() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Perfect for you">
      <Header2 />
      <Products1 />
    </div>
  );
}

function Header3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between leading-[normal] not-italic pl-[8px] relative w-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[14px] text-black">For this summer</p>
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#006ffd] text-[12px]">See more</p>
        </div>
      </div>
    </div>
  );
}

function Image11() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image10() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image11 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="h-[120px] relative shrink-0 w-full">
      <Image10 />
    </div>
  );
}

function Title5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#1f2024] w-full whitespace-pre-wrap" data-name="Title">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[0.12px] w-full">Amazing T-shirt</p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14px] w-full">€ 12.00</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Title5 />
      </div>
    </div>
  );
}

function VerticalCard4() {
  return (
    <div className="bg-[#f8f9fe] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[200px]" data-name="Vertical Card">
      <Frame4 />
      <Content4 />
    </div>
  );
}

function Image13() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image12() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image13 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="h-[120px] relative shrink-0 w-full">
      <Image12 />
    </div>
  );
}

function Title6() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#1f2024] w-full whitespace-pre-wrap" data-name="Title">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[0.12px] w-full">Faboulous Pants</p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14px] w-full">€ 15.00</p>
    </div>
  );
}

function Content5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Title6 />
      </div>
    </div>
  );
}

function VerticalCard5() {
  return (
    <div className="bg-[#f8f9fe] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[200px]" data-name="Vertical Card">
      <Frame5 />
      <Content5 />
    </div>
  );
}

function Image15() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image14() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image15 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="h-[120px] relative shrink-0 w-full">
      <Image14 />
    </div>
  );
}

function Title7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#1f2024] w-full whitespace-pre-wrap" data-name="Title">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[0.12px] w-full">Amazing T-shirt</p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14px] w-full">€ 12.00</p>
    </div>
  );
}

function Content6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Title7 />
      </div>
    </div>
  );
}

function VerticalCard6() {
  return (
    <div className="bg-[#f8f9fe] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[200px]" data-name="Vertical Card">
      <Frame6 />
      <Content6 />
    </div>
  );
}

function Image17() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image16() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image17 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="h-[120px] relative shrink-0 w-full">
      <Image16 />
    </div>
  );
}

function Title8() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#1f2024] w-full whitespace-pre-wrap" data-name="Title">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] tracking-[0.12px] w-full">Faboulous Pants</p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[14px] w-full">€ 15.00</p>
    </div>
  );
}

function Content7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Title8 />
      </div>
    </div>
  );
}

function VerticalCard7() {
  return (
    <div className="bg-[#f8f9fe] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[200px]" data-name="Vertical Card">
      <Frame7 />
      <Content7 />
    </div>
  );
}

function Products2() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Products">
      <VerticalCard4 />
      <VerticalCard5 />
      <VerticalCard6 />
      <VerticalCard7 />
    </div>
  );
}

function ForThisSummer() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="For this summer">
      <Header3 />
      <Products2 />
    </div>
  );
}

function Products() {
  return (
    <div className="h-[486px] relative shrink-0 w-full" data-name="Products">
      <div className="content-stretch flex flex-col gap-[40px] items-start px-[16px] py-[24px] relative size-full">
        <PerfectForYou />
        <ForThisSummer />
      </div>
    </div>
  );
}

function Feed() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[107.41px_0.04px_87.59px_-0.04px] items-end" data-name="Feed">
      <Banner />
      <Products />
    </div>
  );
}

function Home() {
  return (
    <div className="absolute bg-white h-[812px] left-[45px] overflow-clip top-[170px] w-[375px]" data-name="Home">
      <Header1 />
      <Badge />
      <TabBar />
      <IOsStatusBar />
      <Feed />
    </div>
  );
}

function Number() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Number">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" fill="var(--fill-0, #B4DBFF)" id="Background" r="12" />
      </svg>
      <div className="absolute bottom-1/4 flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[41.67%] not-italic right-[37.5%] text-[10px] text-center text-white top-1/4 tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[normal]">1</p>
      </div>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Success">
          <g id="Mask group">
            <mask height="22" id="mask0_1_3491" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="22" x="1" y="1">
              <circle cx="12" cy="12" fill="var(--fill-0, #D9D9D9)" id="Ellipse" r="11" />
            </mask>
            <g mask="url(#mask0_1_3491)">
              <rect fill="var(--fill-0, #B4DBFF)" height="24" id="Fill" width="24" />
            </g>
          </g>
          <path d={svgPaths.p3d1f1a00} fill="var(--fill-0, #006FFD)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Step() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Step 1">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-center p-[8px] relative w-full">
          <Number />
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#8f9098] text-[12px]">Your bag</p>
        </div>
      </div>
    </div>
  );
}

function Number1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Number">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" fill="var(--fill-0, #B4DBFF)" id="Background" r="12" />
      </svg>
      <div className="absolute bottom-1/4 flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[37.5%] not-italic right-[33.33%] text-[10px] text-center text-white top-1/4 tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[normal]">2</p>
      </div>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Success">
          <g id="Mask group">
            <mask height="22" id="mask0_1_3491" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="22" x="1" y="1">
              <circle cx="12" cy="12" fill="var(--fill-0, #D9D9D9)" id="Ellipse" r="11" />
            </mask>
            <g mask="url(#mask0_1_3491)">
              <rect fill="var(--fill-0, #B4DBFF)" height="24" id="Fill" width="24" />
            </g>
          </g>
          <path d={svgPaths.p3d1f1a00} fill="var(--fill-0, #006FFD)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Step1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Step 2">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-center p-[8px] relative w-full">
          <Number1 />
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#8f9098] text-[12px]">Shipping</p>
        </div>
      </div>
    </div>
  );
}

function Number2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Number">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" fill="var(--fill-0, #006FFD)" id="Background" r="12" />
      </svg>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-1/2 not-italic text-[10px] text-center text-white top-1/2 tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[normal]">3</p>
      </div>
    </div>
  );
}

function Step2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]" data-name="Step 3">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-center p-[8px] relative w-full">
          <Number2 />
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[12px]">Payment</p>
        </div>
      </div>
    </div>
  );
}

function Number3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Number">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" fill="var(--fill-0, #F8F9FE)" id="Background" r="12" />
      </svg>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-1/2 not-italic text-[#8f9098] text-[10px] text-center top-1/2 tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[normal]">4</p>
      </div>
    </div>
  );
}

function Step3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Step 4">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-center p-[8px] relative w-full">
          <Number3 />
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#8f9098] text-[12px]">Review</p>
        </div>
      </div>
    </div>
  );
}

function Stepper() {
  return (
    <div className="absolute bg-white content-stretch flex items-start left-[0.04px] p-[8px] right-[-0.04px] top-[99.84px]" data-name="Stepper">
      <Step />
      <Step1 />
      <Step2 />
      <Step3 />
    </div>
  );
}

function Action1() {
  return (
    <div className="absolute inset-[31.82%_80.37%_27.27%_5.31%] overflow-clip" data-name="Action">
      <p className="-translate-x-1/2 absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] left-[27px] not-italic text-[#1f2024] text-[15px] text-center top-[calc(50%-9px)] tracking-[-0.165px] w-[54px] whitespace-pre-wrap">9:41</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="-translate-y-1/2 absolute h-[14px] overflow-clip right-[14px] top-[calc(50%+1px)] w-[68px]" data-name="Container">
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-[41px] not-italic text-[#1f2024] text-[17px] top-[-3px]">􀛨</p>
      <div className="absolute inset-[11.43%_74.12%_12.14%_0.74%]" data-name="Signal">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.0996 10.7002">
          <path d={svgPaths.p29961000} fill="var(--fill-0, #1F2024)" id="Signal" />
        </svg>
      </div>
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-[21px] not-italic text-[#1f2024] text-[14px] top-[-1px]">􀙇</p>
    </div>
  );
}

function IOsStatusBar1() {
  return (
    <div className="absolute backdrop-blur-[20px] bg-white h-[44px] left-0 right-0 top-0" data-name="iOS / Status Bar">
      <Action1 />
      <Container1 />
    </div>
  );
}

function NavBar() {
  return (
    <div className="absolute bg-white h-[56px] leading-[normal] left-0 not-italic overflow-clip right-0 top-[43.84px]" data-name="Nav Bar">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold left-[calc(50%+0.5px)] text-[#1f2024] text-[14px] text-center top-[calc(50%-8.5px)]">Checkout</p>
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold left-[24px] text-[#006ffd] text-[12px] top-[calc(50%-7.5px)]">Cancel</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-0 not-italic pb-[24px] pt-[32px] px-[24px] right-0 top-[183.84px] whitespace-pre-wrap">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[#1f2024] text-[16px] tracking-[0.08px] w-full">Choose a payment method</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] text-[12px] tracking-[0.12px] w-full">{`You won't be charged until you review the order on the next page`}</p>
    </div>
  );
}

function ButtonPrimary() {
  return (
    <div className="bg-[#006ffd] h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Button Primary">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white">Continue</p>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute bottom-[0.16px] content-stretch flex flex-col items-center left-0 p-[24px] right-0">
      <ButtonPrimary />
    </div>
  );
}

function RadioButton() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Radio Button">
      <div className="absolute inset-[-6.25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <g id="Radio Button">
            <rect fill="var(--fill-0, #006FFD)" height="17" rx="8.5" width="17" x="0.5" y="0.5" />
            <rect height="17" rx="8.5" stroke="var(--stroke-0, #006FFD)" strokeLinecap="round" strokeLinejoin="round" width="17" x="0.5" y="0.5" />
            <circle cx="9" cy="9" fill="var(--fill-0, white)" id="Ellipse 2" r="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function CreditCard() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Credit card">
      <RadioButton />
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#71727a] text-[12px]">Credit Card</p>
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal gap-[4px] items-start min-h-px min-w-px not-italic relative whitespace-pre-wrap" data-name="Content">
      <p className="leading-[20px] relative shrink-0 text-[#1f2024] text-[14px] w-full">Mastercard</p>
      <p className="leading-[16px] relative shrink-0 text-[#71727a] text-[12px] tracking-[0.12px] w-full">xxxx xxxx xxxx 1234</p>
    </div>
  );
}

function RightButton() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.9998">
        <g id="Right Button">
          <mask height="9" id="mask0_1_3434" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="12" x="0" y="2">
            <path clipRule="evenodd" d={svgPaths.p356a2080} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3434)">
            <rect fill="var(--fill-0, #006FFD)" height="11.9995" id="Fill" width="11.9995" x="0.000244131" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ListItem() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex gap-[16px] items-center p-[16px] relative rounded-[12px] shrink-0 w-[311px]" data-name="List Item">
      <Content8 />
      <RightButton />
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal gap-[4px] items-start min-h-px min-w-px not-italic relative whitespace-pre-wrap" data-name="Content">
      <p className="leading-[20px] relative shrink-0 text-[#1f2024] text-[14px] w-full">Visa</p>
      <p className="leading-[16px] relative shrink-0 text-[#71727a] text-[12px] tracking-[0.12px] w-full">xxxx xxxx xxxx 9876</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="content-stretch flex items-center p-[16px] relative rounded-[12px] shrink-0 w-[311px]" data-name="List Item">
      <div aria-hidden="true" className="absolute border-[#c5c6cc] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Content9 />
    </div>
  );
}

function LeftIcon() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Left Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Left Icon">
          <mask height="12" id="mask0_1_3507" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="12" x="0" y="0">
            <path d={svgPaths.pb39bb30} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3507)">
            <rect fill="var(--fill-0, #006FFD)" height="12" id="Fill" width="12" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonTerciary() {
  return (
    <div className="h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="Button Terciary">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative size-full">
          <LeftIcon />
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#006ffd] text-[12px]">Add new card</p>
        </div>
      </div>
    </div>
  );
}

function Cards() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Cards">
      <ListItem />
      <ListItem1 />
      <ButtonTerciary />
    </div>
  );
}

function Check() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[10px] top-1/2" data-name="Check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 9.99984">
        <g id="Check">
          <mask height="8" id="mask0_1_3471" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="10" x="0" y="1">
            <path clipRule="evenodd" d={svgPaths.p20037100} fill="var(--fill-0, white)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3471)">
            <rect fill="var(--fill-0, white)" height="9.99961" id="Fill" width="9.99961" x="0.000203443" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Checkbox() {
  return (
    <div className="bg-[#006ffd] relative rounded-[4px] shrink-0 size-[16px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-[#006ffd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Check />
    </div>
  );
}

function BillingAddress() {
  return (
    <div className="relative shrink-0 w-full" data-name="Billing Address">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] relative w-full">
          <Checkbox />
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[#71727a] text-[12px] tracking-[0.12px] whitespace-pre-wrap">My billing address is the same as my shipping address</p>
        </div>
      </div>
    </div>
  );
}

function Option() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Option 1">
      <div aria-hidden="true" className="absolute border-[#d4d6dd] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[16px] relative w-full">
        <CreditCard />
        <Cards />
        <BillingAddress />
      </div>
    </div>
  );
}

function RadioButton1() {
  return (
    <div className="relative rounded-[500px] shrink-0 size-[16px]" data-name="Radio Button">
      <div aria-hidden="true" className="absolute border-[#c5c6cc] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[500px]" />
    </div>
  );
}

function ApplePay() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Apple Pay">
      <RadioButton1 />
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#71727a] text-[12px]">Apple Pay</p>
    </div>
  );
}

function Option1() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Option 2">
      <div aria-hidden="true" className="absolute border-[#d4d6dd] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <ApplePay />
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[0.04px] p-[16px] right-[-0.04px] top-[298.84px]">
      <Option />
      <Option1 />
    </div>
  );
}

function Checkout() {
  return (
    <div className="absolute bg-white h-[812px] left-[1338px] overflow-clip top-[170px] w-[375px]" data-name="Checkout">
      <Stepper />
      <IOsStatusBar1 />
      <NavBar />
      <Frame13 />
      <Frame10 />
      <Frame12 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between not-italic px-[12px] py-[8px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#71727a] text-[14px]">Total</p>
          <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[#1f2024] text-[16px] tracking-[0.08px]">€ 83.00</p>
        </div>
      </div>
    </div>
  );
}

function ButtonPrimary1() {
  return (
    <div className="bg-[#006ffd] h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Button Primary">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white">Checkout</p>
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute bg-white bottom-0 content-stretch flex flex-col gap-[16px] items-center left-0 pb-[24px] pt-[12px] px-[24px] right-0">
      <Frame14 />
      <ButtonPrimary1 />
    </div>
  );
}

function Action2() {
  return (
    <div className="absolute inset-[31.82%_80.37%_27.27%_5.31%] overflow-clip" data-name="Action">
      <p className="-translate-x-1/2 absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] left-[27px] not-italic text-[#1f2024] text-[15px] text-center top-[calc(50%-9px)] tracking-[-0.165px] w-[54px] whitespace-pre-wrap">9:41</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="-translate-y-1/2 absolute h-[14px] overflow-clip right-[14px] top-[calc(50%+1px)] w-[68px]" data-name="Container">
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-[41px] not-italic text-[#1f2024] text-[17px] top-[-3px]">􀛨</p>
      <div className="absolute inset-[11.43%_74.12%_12.14%_0.74%]" data-name="Signal">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.0996 10.7002">
          <path d={svgPaths.p29961000} fill="var(--fill-0, #1F2024)" id="Signal" />
        </svg>
      </div>
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-[21px] not-italic text-[#1f2024] text-[14px] top-[-1px]">􀙇</p>
    </div>
  );
}

function IOsStatusBar2() {
  return (
    <div className="absolute backdrop-blur-[20px] bg-white h-[44px] left-0 right-0 top-0" data-name="iOS / Status Bar">
      <Action2 />
      <Container2 />
    </div>
  );
}

function LeftButton() {
  return (
    <div className="-translate-y-1/2 absolute left-[24px] size-[20px] top-1/2" data-name="Left Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 19.9997">
        <g id="Left Button">
          <mask height="20" id="mask0_1_3483" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="12" x="4" y="0">
            <path clipRule="evenodd" d={svgPaths.p3742000} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3483)">
            <rect fill="var(--fill-0, #006FFD)" height="19.9992" id="Fill" width="19.9992" x="0.000406885" y="-0.00137324" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function NavBar1() {
  return (
    <div className="absolute bg-white h-[56px] left-[-0.04px] overflow-clip right-[0.04px] top-[44px]" data-name="Nav Bar">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#1f2024] text-[14px] text-center top-[calc(50%-8.5px)]">Your bag</p>
      <LeftButton />
    </div>
  );
}

function Image19() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image18() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex flex-col h-[100px] items-center justify-center p-[40px] relative rounded-[16px] shrink-0 w-[90px]" data-name="Image">
      <Image19 />
    </div>
  );
}

function TitleAndDetails() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[12px] w-full" data-name="Title and details">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#1f2024]">Amazing T-shirt</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] tracking-[0.12px]">Black / M</p>
    </div>
  );
}

function Minus1() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Minus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Minus">
          <mask height="2" id="mask0_1_3426" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="1" y="4">
            <path clipRule="evenodd" d={svgPaths.p1eeb8580} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3426)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Minus() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Minus">
      <Minus1 />
    </div>
  );
}

function Number4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[4px] py-[6px] relative rounded-[8px] shrink-0" data-name="Number">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] text-center">1</p>
    </div>
  );
}

function Add1() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Add">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Add">
          <mask height="10" id="mask0_1_3430" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="10" x="0" y="0">
            <path d={svgPaths.p1d7a8580} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3430)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Add() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Add">
      <Add1 />
    </div>
  );
}

function NumberInputField() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative rounded-[32px] shrink-0" data-name="Number Input Field">
      <Minus />
      <Number4 />
      <Add />
    </div>
  );
}

function QuantityAndPrice() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Quantity and price">
      <NumberInputField />
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[14px]">€ 12.00</p>
    </div>
  );
}

function Content10() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Content">
      <div className="content-stretch flex flex-col items-start justify-between px-[16px] py-[12px] relative size-full">
        <TitleAndDetails />
        <QuantityAndPrice />
      </div>
    </div>
  );
}

function ShoppingCartItem() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[16px] shrink-0 w-full" data-name="Shopping Cart Item">
      <Image18 />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Content10 />
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute bottom-full left-0 right-0 top-0" data-name="Divider">
        <div className="absolute inset-[-0.25px_-0.08%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327.5 0.5">
            <path d="M0.25 0.25H327.25" id="Divider" stroke="var(--stroke-0, #D4D6DD)" strokeLinecap="round" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Image21() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image20() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex flex-col h-[100px] items-center justify-center p-[40px] relative rounded-[16px] shrink-0 w-[90px]" data-name="Image">
      <Image21 />
    </div>
  );
}

function TitleAndDetails1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[12px] w-full" data-name="Title and details">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#1f2024]">Faboulous Pants</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] tracking-[0.12px]">Blue / 42</p>
    </div>
  );
}

function Minus3() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Minus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Minus">
          <mask height="2" id="mask0_1_3426" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="1" y="4">
            <path clipRule="evenodd" d={svgPaths.p1eeb8580} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3426)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Minus2() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Minus">
      <Minus3 />
    </div>
  );
}

function Number5() {
  return (
    <div className="content-stretch flex items-center justify-center px-[4px] py-[6px] relative rounded-[8px] shrink-0" data-name="Number">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] text-center">1</p>
    </div>
  );
}

function Add3() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Add">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Add">
          <mask height="10" id="mask0_1_3430" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="10" x="0" y="0">
            <path d={svgPaths.p1d7a8580} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3430)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Add2() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Add">
      <Add3 />
    </div>
  );
}

function NumberInputField1() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative rounded-[32px] shrink-0" data-name="Number Input Field">
      <Minus2 />
      <Number5 />
      <Add2 />
    </div>
  );
}

function QuantityAndPrice1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Quantity and price">
      <NumberInputField1 />
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[14px]">€ 15.00</p>
    </div>
  );
}

function Content11() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Content">
      <div className="content-stretch flex flex-col items-start justify-between px-[16px] py-[12px] relative size-full">
        <TitleAndDetails1 />
        <QuantityAndPrice1 />
      </div>
    </div>
  );
}

function ShoppingCartItem1() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[16px] shrink-0 w-full" data-name="Shopping Cart Item">
      <Image20 />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Content11 />
      </div>
    </div>
  );
}

function Divider1() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute bottom-full left-0 right-0 top-0" data-name="Divider">
        <div className="absolute inset-[-0.25px_-0.08%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327.5 0.5">
            <path d="M0.25 0.25H327.25" id="Divider" stroke="var(--stroke-0, #D4D6DD)" strokeLinecap="round" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Image23() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image22() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex flex-col h-[100px] items-center justify-center p-[40px] relative rounded-[16px] shrink-0 w-[90px]" data-name="Image">
      <Image23 />
    </div>
  );
}

function TitleAndDetails2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[12px] w-full" data-name="Title and details">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#1f2024]">Spectacular Dress</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] tracking-[0.12px]">Gold / L</p>
    </div>
  );
}

function Minus5() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Minus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Minus">
          <mask height="2" id="mask0_1_3426" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="1" y="4">
            <path clipRule="evenodd" d={svgPaths.p1eeb8580} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3426)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Minus4() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Minus">
      <Minus5 />
    </div>
  );
}

function Number6() {
  return (
    <div className="content-stretch flex items-center justify-center px-[4px] py-[6px] relative rounded-[8px] shrink-0" data-name="Number">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] text-center">1</p>
    </div>
  );
}

function Add5() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Add">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Add">
          <mask height="10" id="mask0_1_3430" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="10" x="0" y="0">
            <path d={svgPaths.p1d7a8580} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3430)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Add4() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Add">
      <Add5 />
    </div>
  );
}

function NumberInputField2() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative rounded-[32px] shrink-0" data-name="Number Input Field">
      <Minus4 />
      <Number6 />
      <Add4 />
    </div>
  );
}

function QuantityAndPrice2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Quantity and price">
      <NumberInputField2 />
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[14px]">€ 20.00</p>
    </div>
  );
}

function Content12() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Content">
      <div className="content-stretch flex flex-col items-start justify-between px-[16px] py-[12px] relative size-full">
        <TitleAndDetails2 />
        <QuantityAndPrice2 />
      </div>
    </div>
  );
}

function ShoppingCartItem2() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[16px] shrink-0 w-full" data-name="Shopping Cart Item">
      <Image22 />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Content12 />
      </div>
    </div>
  );
}

function Divider2() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="Divider">
      <div className="absolute bottom-full left-0 right-0 top-0" data-name="Divider">
        <div className="absolute inset-[-0.25px_-0.08%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327.5 0.5">
            <path d="M0.25 0.25H327.25" id="Divider" stroke="var(--stroke-0, #D4D6DD)" strokeLinecap="round" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Image25() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image24() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex flex-col h-[100px] items-center justify-center p-[40px] relative rounded-[16px] shrink-0 w-[90px]" data-name="Image">
      <Image25 />
    </div>
  );
}

function TitleAndDetails3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[12px] w-full" data-name="Title and details">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#1f2024]">Stunning Jacket</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] tracking-[0.12px]">Blue / M</p>
    </div>
  );
}

function Minus7() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Minus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Minus">
          <mask height="2" id="mask0_1_3426" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="1" y="4">
            <path clipRule="evenodd" d={svgPaths.p1eeb8580} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3426)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Minus6() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Minus">
      <Minus7 />
    </div>
  );
}

function Number7() {
  return (
    <div className="content-stretch flex items-center justify-center px-[4px] py-[6px] relative rounded-[8px] shrink-0" data-name="Number">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] text-center">1</p>
    </div>
  );
}

function Add7() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Add">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Add">
          <mask height="10" id="mask0_1_3430" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="10" x="0" y="0">
            <path d={svgPaths.p1d7a8580} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3430)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Add6() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Add">
      <Add7 />
    </div>
  );
}

function NumberInputField3() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative rounded-[32px] shrink-0" data-name="Number Input Field">
      <Minus6 />
      <Number7 />
      <Add6 />
    </div>
  );
}

function QuantityAndPrice3() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Quantity and price">
      <NumberInputField3 />
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[14px]">€ 18.00</p>
    </div>
  );
}

function Content13() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Content">
      <div className="content-stretch flex flex-col items-start justify-between px-[16px] py-[12px] relative size-full">
        <TitleAndDetails3 />
        <QuantityAndPrice3 />
      </div>
    </div>
  );
}

function ShoppingCartItem3() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[16px] shrink-0 w-full" data-name="Shopping Cart Item">
      <Image24 />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Content13 />
      </div>
    </div>
  );
}

function Divider3() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Divider">
      <div className="absolute bottom-full left-0 right-0 top-0" data-name="Divider">
        <div className="absolute inset-[-0.25px_-0.08%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327.5 0.5">
            <path d="M0.25 0.25H327.25" id="Divider" stroke="var(--stroke-0, #D4D6DD)" strokeLinecap="round" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Image27() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image26() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex flex-col h-[100px] items-center justify-center p-[40px] relative rounded-[16px] shrink-0 w-[90px]" data-name="Image">
      <Image27 />
    </div>
  );
}

function TitleAndDetails4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[12px] w-full" data-name="Title and details">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#1f2024]">Wonderful Shoes</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] tracking-[0.12px]">Green / 39</p>
    </div>
  );
}

function Minus9() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Minus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Minus">
          <mask height="2" id="mask0_1_3426" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="1" y="4">
            <path clipRule="evenodd" d={svgPaths.p1eeb8580} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3426)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Minus8() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Minus">
      <Minus9 />
    </div>
  );
}

function Number8() {
  return (
    <div className="content-stretch flex items-center justify-center px-[4px] py-[6px] relative rounded-[8px] shrink-0" data-name="Number">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] text-center">1</p>
    </div>
  );
}

function Add9() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="Add">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Add">
          <mask height="10" id="mask0_1_3430" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="10" x="0" y="0">
            <path d={svgPaths.p1d7a8580} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3430)">
            <rect fill="var(--fill-0, #006FFD)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Add8() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex items-center justify-center p-[10px] relative rounded-[26px] shrink-0 size-[24px]" data-name="Add">
      <Add9 />
    </div>
  );
}

function NumberInputField4() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative rounded-[32px] shrink-0" data-name="Number Input Field">
      <Minus8 />
      <Number8 />
      <Add8 />
    </div>
  );
}

function QuantityAndPrice4() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Quantity and price">
      <NumberInputField4 />
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[14px]">€ 18.00</p>
    </div>
  );
}

function Content14() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Content">
      <div className="content-stretch flex flex-col items-start justify-between px-[16px] py-[12px] relative size-full">
        <TitleAndDetails4 />
        <QuantityAndPrice4 />
      </div>
    </div>
  );
}

function ShoppingCartItem4() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[16px] shrink-0 w-full" data-name="Shopping Cart Item">
      <Image26 />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Content14 />
      </div>
    </div>
  );
}

function Divider4() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Divider">
      <div className="absolute bottom-full left-0 right-0 top-0" data-name="Divider">
        <div className="absolute inset-[-0.25px_-0.08%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327.5 0.5">
            <path d="M0.25 0.25H327.25" id="Divider" stroke="var(--stroke-0, #D4D6DD)" strokeLinecap="round" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] h-[577px] items-start left-0 p-[24px] right-0 top-[100px]">
      <ShoppingCartItem />
      <Divider />
      <ShoppingCartItem1 />
      <Divider1 />
      <ShoppingCartItem2 />
      <Divider2 />
      <ShoppingCartItem3 />
      <Divider3 />
      <ShoppingCartItem4 />
      <Divider4 />
    </div>
  );
}

function Cart() {
  return (
    <div className="absolute bg-white h-[812px] left-[907px] overflow-clip top-[170px] w-[375px]" data-name="Cart">
      <Frame11 />
      <IOsStatusBar2 />
      <NavBar1 />
      <Frame15 />
    </div>
  );
}

function Close() {
  return (
    <div className="absolute left-[24px] size-[20px] top-[54px]" data-name="Close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Close">
          <mask height="18" id="mask0_1_3398" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="18" x="1" y="1">
            <g id="Shape">
              <path clipRule="evenodd" d={svgPaths.p2bcd8f80} fill="var(--fill-0, #006FFD)" fillRule="evenodd" />
              <path clipRule="evenodd" d={svgPaths.p16159f00} fill="var(--fill-0, #006FFD)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3398)">
            <rect fill="var(--fill-0, #2F3036)" height="20" id="Fill" width="20" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Action3() {
  return (
    <div className="absolute inset-[31.82%_80.37%_27.27%_5.31%] overflow-clip" data-name="Action">
      <p className="-translate-x-1/2 absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] left-[27px] not-italic text-[#1f2024] text-[15px] text-center top-[calc(50%-9px)] tracking-[-0.165px] w-[54px] whitespace-pre-wrap">9:41</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="-translate-y-1/2 absolute h-[14px] overflow-clip right-[14px] top-[calc(50%+1px)] w-[68px]" data-name="Container">
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-[41px] not-italic text-[#1f2024] text-[17px] top-[-3px]">􀛨</p>
      <div className="absolute inset-[11.43%_74.12%_12.14%_0.74%]" data-name="Signal">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.0996 10.7002">
          <path d={svgPaths.p29961000} fill="var(--fill-0, #1F2024)" id="Signal" />
        </svg>
      </div>
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-[21px] not-italic text-[#1f2024] text-[14px] top-[-1px]">􀙇</p>
    </div>
  );
}

function IOsStatusBar3() {
  return (
    <div className="absolute h-[44px] left-0 right-0 top-0" data-name="iOS / Status Bar">
      <Action3 />
      <Container3 />
    </div>
  );
}

function Image29() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3517" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3517)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image28() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-center justify-center p-[40px]" data-name="Image">
      <Image29 />
    </div>
  );
}

function Dot5() {
  return <div className="bg-[#1f2024] opacity-10 rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function Dot6() {
  return <div className="bg-[#006ffd] rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function Dot7() {
  return <div className="bg-[#1f2024] opacity-10 rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function Dot8() {
  return <div className="bg-[#1f2024] opacity-10 rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function Dot9() {
  return <div className="bg-[#1f2024] opacity-10 rounded-[24px] shrink-0 size-[8px]" data-name=".Dot" />;
}

function PaginationDots1() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[15.41px] content-stretch flex gap-[8px] items-center justify-center left-1/2" data-name="Pagination Dots">
      <Dot5 />
      <Dot6 />
      <Dot7 />
      <Dot8 />
      <Dot9 />
    </div>
  );
}

function Photo() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Photo">
      <Image28 />
      <PaginationDots1 />
    </div>
  );
}

function Title9() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[#1f2024]" data-name="Title">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[18px] tracking-[0.09px]">Amazing T-Shirt</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[16px]">€ 12.00</p>
    </div>
  );
}

function HeartOutlined1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Heart Outlined">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Heart Outlined">
          <mask height="18" id="mask0_1_3412" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="1">
            <path clipRule="evenodd" d={svgPaths.p15769b80} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3412)">
            <rect fill="var(--fill-0, #2F3036)" height="20" id="Fill" width="20" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Title9 />
      <HeartOutlined1 />
    </div>
  );
}

function Details1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Details">
      <Frame9 />
      <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#71727a] text-[0px] text-[12px] tracking-[0.12px] w-[327px] whitespace-pre-wrap">
        <p className="mb-0">
          <span className="leading-[16px]">The perfect T-shirt for when you want to feel</span>
          <span className="leading-[16px] text-[#71727a] tracking-[0.12px]">{` comfortable but still stylish. Amazing for `}</span>
          <span className="leading-[16px]">{`all ocasions. `}</span>
        </p>
        <p>
          <span className="leading-[16px]">{`Made of 100% cotton fabric in four colours. Its modern style gives a lighter look to the outfit. `}</span>
          <span className="leading-[16px] text-[#71727a] tracking-[0.12px]">Perfect for the warmest days.</span>
        </p>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex items-start px-[4px] relative shrink-0" data-name="Text">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#006ffd] text-[10px] text-center tracking-[0.5px] uppercase">XS</p>
    </div>
  );
}

function Tag() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[12px] shrink-0" data-name="Tag">
      <Text />
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex items-start px-[4px] relative shrink-0" data-name="Text">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[10px] text-center text-white tracking-[0.5px] uppercase">S</p>
    </div>
  );
}

function Tag1() {
  return (
    <div className="bg-[#006ffd] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[12px] shrink-0" data-name="Tag">
      <Text1 />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex items-start px-[4px] relative shrink-0" data-name="Text">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#006ffd] text-[10px] text-center tracking-[0.5px] uppercase">M</p>
    </div>
  );
}

function Tag2() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[12px] shrink-0" data-name="Tag">
      <Text2 />
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex items-start px-[4px] relative shrink-0" data-name="Text">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#006ffd] text-[10px] text-center tracking-[0.5px] uppercase">L</p>
    </div>
  );
}

function Tag3() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[12px] shrink-0" data-name="Tag">
      <Text3 />
    </div>
  );
}

function Text4() {
  return (
    <div className="content-stretch flex items-start px-[4px] relative shrink-0" data-name="Text">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#006ffd] text-[10px] text-center tracking-[0.5px] uppercase">XL</p>
    </div>
  );
}

function Tag4() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[12px] shrink-0" data-name="Tag">
      <Text4 />
    </div>
  );
}

function Colours() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Colours">
      <Tag />
      <Tag1 />
      <Tag2 />
      <Tag3 />
      <Tag4 />
    </div>
  );
}

function Size() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Size">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[12px]">Size</p>
      <Colours />
    </div>
  );
}

function Icon5() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <g id="Icon">
          <mask height="7" id="mask0_1_3402" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="0" y="1">
            <path clipRule="evenodd" d={svgPaths.p18c62a00} fill="var(--fill-0, white)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3402)">
            <rect fill="var(--fill-0, white)" height="7.99981" id="Fill" width="7.99969" x="0.000162754" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Badge1() {
  return (
    <div className="absolute bg-[#006ffd] content-stretch flex items-center justify-center left-[20px] p-[4px] rounded-[12px] size-[16px] top-[-4px]" data-name="Badge">
      <div aria-hidden="true" className="absolute border-2 border-solid border-white inset-[-2px] pointer-events-none rounded-[14px]" />
      <Icon5 />
    </div>
  );
}

function Selected() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Selected">
      <div className="absolute left-0 size-[32px] top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <circle cx="16" cy="16" fill="var(--fill-0, #C5C6CC)" id="Ellipse 7" r="16" />
        </svg>
      </div>
      <Badge1 />
    </div>
  );
}

function Colours1() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Colours">
      <div className="relative shrink-0 size-[32px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <circle cx="16" cy="16" fill="var(--fill-0, #1F2024)" id="Ellipse 5" r="16" />
        </svg>
      </div>
      <div className="relative shrink-0 size-[32px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <circle cx="16" cy="16" fill="var(--fill-0, #71727A)" id="Ellipse 6" r="16" />
        </svg>
      </div>
      <Selected />
      <div className="relative shrink-0 size-[32px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <circle cx="16" cy="16" fill="var(--fill-0, #E8E9F1)" id="Ellipse 8" r="16" />
        </svg>
      </div>
    </div>
  );
}

function Color() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-name="Color">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[12px]">Color</p>
      <Colours1 />
    </div>
  );
}

function Options() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0" data-name="Options">
      <Size />
      <Color />
    </div>
  );
}

function LeftIcon1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Left Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Left Icon">
          <mask height="12" id="mask0_1_3497" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="12" x="0" y="0">
            <path d={svgPaths.pb39bb30} fill="var(--fill-0, white)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3497)">
            <rect fill="var(--fill-0, white)" height="12" id="Fill" width="12" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonPrimary2() {
  return (
    <div className="bg-[#006ffd] h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Button Primary">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative size-full">
          <LeftIcon1 />
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white">Add to bag</p>
        </div>
      </div>
    </div>
  );
}

function Details() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Details">
      <div className="content-stretch flex flex-col gap-[40px] items-start p-[24px] relative w-full">
        <Details1 />
        <Options />
        <ButtonPrimary2 />
      </div>
    </div>
  );
}

function Feed1() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-0 items-end" data-name="Feed">
      <Photo />
      <Details />
    </div>
  );
}

function ProductPage() {
  return (
    <div className="absolute bg-white h-[812px] left-[476px] overflow-clip top-[170px] w-[375px]" data-name="Product Page">
      <Close />
      <IOsStatusBar3 />
      <Feed1 />
    </div>
  );
}

export default function ECommerce() {
  return (
    <div className="bg-[#f8f9fe] relative size-full" data-name="E-commerce">
      <Header />
      <Home />
      <Checkout />
      <Cart />
      <ProductPage />
    </div>
  );
}