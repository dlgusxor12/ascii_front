import svgPaths from "./svg-0meee2jb14";

function StarFilled() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Star Filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_3655)" id="Star Filled">
          <mask height="16" id="mask0_1_3655" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="17" x="-1" y="0">
            <path d={svgPaths.p2bbf7200} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3655)">
            <rect fill="var(--fill-0, #1F2024)" height="16" id="Fill" width="16" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3655">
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

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[normal] not-italic p-[10px] relative shrink-0">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#8f9098] text-[8px] tracking-[0.8px] uppercase">Templates</p>
      <p className="font-['Inter:Black',sans-serif] font-black relative shrink-0 text-[#1f2024] text-[24px] tracking-[0.24px]">Empty State</p>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Title">
      <Icon />
      <Frame />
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

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_3641)" id="Icon">
          <mask height="20" id="mask0_1_3641" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <path d={svgPaths.p163e0000} fill="var(--fill-0, black)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3641)">
            <rect fill="var(--fill-0, #D4D6DD)" height="20" id="Fill" width="20" y="-0.00109863" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3641">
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
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#71727a] text-[10px] text-center tracking-[0.15px]">Explore</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <mask height="18" id="mask0_1_3667" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="18" x="1" y="1">
            <path d={svgPaths.p575dbf0} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3667)">
            <rect fill="var(--fill-0, #006FFD)" height="20" id="Fill" width="20" />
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
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[10px] text-center">Projects</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <mask height="18" id="mask0_1_3637" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="1">
            <path d={svgPaths.p25c9c600} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3637)">
            <rect fill="var(--fill-0, #D4D6DD)" height="20" id="Fill" width="20" y="-0.000549316" />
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
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#71727a] text-[10px] text-center tracking-[0.15px]">Inbox</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <mask height="20" id="mask0_1_3633" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="18" x="1" y="0">
            <g id="Shape">
              <path d={svgPaths.p23730000} fill="var(--fill-0, #006FFD)" />
              <path d={svgPaths.p169fe80} fill="var(--fill-0, #006FFD)" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3633)">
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

function RightButton() {
  return (
    <div className="-translate-y-1/2 absolute right-[24px] size-[20px] top-1/2" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 19.9997">
        <g id="Right Button">
          <mask height="20" id="mask0_1_3621" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <path clipRule="evenodd" d={svgPaths.p3a566180} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3621)">
            <rect fill="var(--fill-0, #006FFD)" height="19.9997" id="Fill" width="20" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function NavBar() {
  return (
    <div className="absolute bg-white h-[56px] left-0 overflow-clip right-0 top-[44px]" data-name="Nav Bar">
      <RightButton />
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#1f2024] text-[14px] text-center top-[calc(50%-8.5px)]">Projects</p>
    </div>
  );
}

function Section() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[12px] z-[5]" data-name="Section 1">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#71727a] text-[12px] text-center">To do</p>
        </div>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[12px] z-[3]" data-name="Section 2">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#71727a] text-[12px] text-center">In progress</p>
        </div>
      </div>
    </div>
  );
}

function Section2() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[12px] z-[1]" data-name="Section 3">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[12px] text-center">Finished</p>
        </div>
      </div>
    </div>
  );
}

function ContentSwitcher() {
  return (
    <div className="absolute bg-[#f8f9fe] content-stretch flex isolate items-center justify-center left-[16px] p-[4px] right-[16px] rounded-[16px] top-[109.89px]" data-name="Content Switcher">
      <Section />
      <div className="h-[10px] relative shrink-0 w-0 z-[4]" data-name="Divider">
        <div className="absolute inset-[-5%_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 11">
            <path d="M0.5 0.5V10.5" id="Divider" stroke="var(--stroke-0, #C5C6CC)" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Section1 />
      <Section2 />
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3625" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3625)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image() {
  return (
    <div className="bg-[#eaf2ff] content-stretch flex flex-col items-center justify-center p-[40px] relative rounded-[24px] shrink-0 size-[100px]" data-name="Image">
      <Image1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-center whitespace-pre-wrap">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[#1f2024] text-[18px] tracking-[0.09px] w-[238.448px]">Nothing here. For now.</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#71727a] text-[14px] w-[238.448px]">{`This is where you’ll find your finished projects. `}</p>
    </div>
  );
}

function ButtonPrimary() {
  return (
    <div className="bg-[#006ffd] content-stretch flex gap-[8px] h-[40px] items-center justify-center overflow-clip px-[16px] py-[12px] relative rounded-[12px] shrink-0" data-name="Button Primary">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white">Start a project</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[32px] items-center left-1/2 p-[24px] top-[calc(50%+13.89px)] w-[375px]">
      <Image />
      <Frame2 />
      <ButtonPrimary />
    </div>
  );
}

function EmptyState1() {
  return (
    <div className="absolute bg-white h-[812px] left-[45px] overflow-clip top-[170px] w-[375px]" data-name="Empty state">
      <TabBar />
      <IOsStatusBar />
      <NavBar />
      <ContentSwitcher />
      <Frame1 />
    </div>
  );
}

export default function EmptyState() {
  return (
    <div className="bg-[#f8f9fe] relative size-full" data-name="Empty state">
      <Header />
      <EmptyState1 />
    </div>
  );
}