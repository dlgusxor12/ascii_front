import svgPaths from "./svg-9wl7fh8jro";

function StarFilled() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Star Filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_3615)" id="Star Filled">
          <mask height="16" id="mask0_1_3615" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="17" x="-1" y="0">
            <path d={svgPaths.p2bbf7200} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3615)">
            <rect fill="var(--fill-0, #1F2024)" height="16" id="Fill" width="16" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3615">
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
      <p className="font-['Inter:Black',sans-serif] font-black relative shrink-0 text-[#1f2024] text-[24px] tracking-[0.24px]">Login</p>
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
    <div className="absolute backdrop-blur-[20px] h-[44px] left-0 right-0 top-0" data-name="iOS / Status Bar">
      <Action />
      <Container />
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px relative" data-name="Text">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8f9098] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Email Address</p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text />
    </div>
  );
}

function Field() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c5c6cc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[327px]" data-name="Text Field">
      <Field />
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px relative" data-name="Text">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8f9098] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Password</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text1 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_3599)" id="Icon">
          <mask height="14" id="mask0_1_3599" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="17" x="0" y="1">
            <path d={svgPaths.p2cb89180} fill="var(--fill-0, #006FFD)" id="Union" />
          </mask>
          <g mask="url(#mask0_1_3599)">
            <rect fill="var(--fill-0, #8F9098)" height="16" id="Fill" width="16" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3599">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Field1() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content1 />
          <Icon1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c5c6cc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[327px]" data-name="Text Field">
      <Field1 />
    </div>
  );
}

function Form() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Form">
      <TextField />
      <TextField1 />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] min-w-full not-italic relative shrink-0 text-[#006ffd] text-[12px] w-[min-content] whitespace-pre-wrap">Forgot password?</p>
    </div>
  );
}

function ButtonPrimary() {
  return (
    <div className="bg-[#006ffd] h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Button Primary">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white">Login</p>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
      <ButtonPrimary />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#006ffd] text-[0px] text-[12px] text-center w-[327px] whitespace-pre-wrap">
        <span className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] text-[#71727a] tracking-[0.12px]">Not a member?</span>
        <span className="leading-[normal]">{` Register now`}</span>
      </p>
    </div>
  );
}

function Login2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Login">
      <Form />
      <Frame1 />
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

function LeftIcon() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Left Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Left Icon">
          <mask height="12" id="mask0_1_3595" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="12" x="0" y="0">
            <g id="Shape">
              <path d={svgPaths.p1c895c00} fill="var(--fill-0, white)" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3595)">
            <rect fill="var(--fill-0, white)" height="12" id="Fill" width="12" x="0.000976562" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonPrimary1() {
  return (
    <div className="bg-[#ed3241] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[16px] py-[8px] relative rounded-[63px] shrink-0 size-[40px]" data-name="Button Primary">
      <LeftIcon />
    </div>
  );
}

function LeftIcon1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Left Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Left Icon">
          <mask height="12" id="mask0_1_3554" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="10" x="1" y="0">
            <g id="Shape">
              <path d={svgPaths.p1b94ba00} fill="var(--fill-0, white)" />
              <path d={svgPaths.p1b94ba00} fill="var(--fill-0, white)" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3554)">
            <rect fill="var(--fill-0, white)" height="12" id="Fill" width="12" x="0.000976562" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonPrimary2() {
  return (
    <div className="bg-[#1f2024] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[16px] py-[8px] relative rounded-[63px] shrink-0 size-[40px]" data-name="Button Primary">
      <LeftIcon1 />
    </div>
  );
}

function LeftIcon2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Left Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Left Icon">
          <mask height="12" id="mask0_1_3574" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="6" x="3" y="0">
            <g id="Shape">
              <path d={svgPaths.p11731a00} fill="var(--fill-0, white)" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3574)">
            <rect fill="var(--fill-0, white)" height="12" id="Fill" width="12" x="0.000976562" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonPrimary3() {
  return (
    <div className="bg-[#006ffd] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[16px] py-[8px] relative rounded-[63px] shrink-0 size-[40px]" data-name="Button Primary">
      <LeftIcon2 />
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Buttons">
      <ButtonPrimary1 />
      <ButtonPrimary2 />
      <ButtonPrimary3 />
    </div>
  );
}

function SocialLogin() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Social Login">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#71727a] text-[12px] text-center tracking-[0.12px] whitespace-nowrap">
        <p className="leading-[16px]">Or continue with</p>
      </div>
      <Buttons />
    </div>
  );
}

function LoginOptions() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-0 px-[24px] py-[40px] top-[312px] w-[375px]" data-name="Login options">
      <div className="flex flex-col font-['Inter:Extra_Bold',sans-serif] font-extrabold justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-black tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[normal]">Welcome!</p>
      </div>
      <Login2 />
      <Divider />
      <SocialLogin />
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[31.999px] relative shrink-0 w-[32px]" data-name="Image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31.9995">
        <g id="Image">
          <mask height="28" id="mask0_1_3581" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="32" x="0" y="2">
            <g id="Shape">
              <path d={svgPaths.p2d3d2100} fill="var(--fill-0, #B4DBFF)" />
              <path clipRule="evenodd" d={svgPaths.p2c1eabb6} fill="var(--fill-0, #B4DBFF)" fillRule="evenodd" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3581)">
            <rect fill="var(--fill-0, #B4DBFF)" height="31.9987" id="Fill" width="31.9987" x="0.000488281" y="-0.000549316" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Image() {
  return (
    <div className="absolute bg-[#eaf2ff] content-stretch flex flex-col inset-[0_0_500px_0] items-center justify-center p-[40px]" data-name="Image">
      <Image1 />
    </div>
  );
}

function Login1() {
  return (
    <div className="absolute bg-white h-[812px] left-[45px] overflow-clip top-[170px] w-[375px]" data-name="Login">
      <IOsStatusBar />
      <LoginOptions />
      <Image />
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
    <div className="absolute backdrop-blur-[20px] h-[44px] left-0 right-0 top-0" data-name="iOS / Status Bar">
      <Action1 />
      <Container1 />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 whitespace-pre-wrap" data-name="Text">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[#1f2024] text-[16px] tracking-[0.08px] w-[327px]">Sign up</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] text-[12px] tracking-[0.12px] w-[327px]">{`Create an account to get started `}</p>
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px relative" data-name="Text">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1f2024] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Luc</p>
      </div>
      <div className="h-[16px] relative shrink-0 w-0" data-name="Cursor">
        <div className="absolute inset-[-4.69%_-0.75px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.5 17.5">
            <path d="M0.75 0.75V16.75" id="Cursor" stroke="var(--stroke-0, #006FFD)" strokeLinecap="round" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text3 />
    </div>
  );
}

function Field2() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content2 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#006ffd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[327px]" data-name="Text Field">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#2f3036] text-[12px] w-full whitespace-pre-wrap">Name</p>
      <Field2 />
    </div>
  );
}

function Text4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px relative" data-name="Text">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8f9098] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">name@email.com</p>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text4 />
    </div>
  );
}

function Field3() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content3 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c5c6cc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[327px]" data-name="Text Field">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#2f3036] text-[12px] w-full whitespace-pre-wrap">Email Address</p>
      <Field3 />
    </div>
  );
}

function Text5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px relative" data-name="Text">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8f9098] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Create a passaword</p>
      </div>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text5 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_3599)" id="Icon">
          <mask height="14" id="mask0_1_3599" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="17" x="0" y="1">
            <path d={svgPaths.p2cb89180} fill="var(--fill-0, #006FFD)" id="Union" />
          </mask>
          <g mask="url(#mask0_1_3599)">
            <rect fill="var(--fill-0, #8F9098)" height="16" id="Fill" width="16" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3599">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Field4() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content4 />
          <Icon2 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c5c6cc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[327px]" data-name="Text Field">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#2f3036] text-[12px] w-full whitespace-pre-wrap">Password</p>
      <Field4 />
    </div>
  );
}

function Text6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px relative" data-name="Text">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#8f9098] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Confirm password</p>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text6 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_3599)" id="Icon">
          <mask height="14" id="mask0_1_3599" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="17" x="0" y="1">
            <path d={svgPaths.p2cb89180} fill="var(--fill-0, #006FFD)" id="Union" />
          </mask>
          <g mask="url(#mask0_1_3599)">
            <rect fill="var(--fill-0, #8F9098)" height="16" id="Fill" width="16" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3599">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Field5() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content5 />
          <Icon3 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c5c6cc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[327px]" data-name="Text Field">
      <Field5 />
    </div>
  );
}

function Form1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Form">
      <TextField2 />
      <TextField3 />
      <TextField4 />
      <TextField5 />
    </div>
  );
}

function Checkbox() {
  return (
    <div className="relative rounded-[6px] shrink-0 size-[24px]" data-name="Checkbox">
      <div aria-hidden="true" className="absolute border-[#c5c6cc] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Checkbox />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[0] min-h-px min-w-px not-italic relative text-[#71727a] text-[0px] text-[12px] tracking-[0.12px] whitespace-pre-wrap">
        <span className="leading-[16px]">{`I've read and agree with the `}</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16px] text-[#006ffd]">Terms and Conditions</span>
        <span className="leading-[16px]">{` and the `}</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16px] text-[#006ffd]">Privacy Policy</span>
        <span className="leading-[16px]">.</span>
      </p>
    </div>
  );
}

function LoginOptions1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] h-[475px] items-start left-0 p-[24px] top-[44px] w-[375px]" data-name="Login options">
      <Text2 />
      <Form1 />
      <Frame2 />
    </div>
  );
}

function Z() {
  return (
    <div className="absolute bg-white h-[43px] left-0 right-[calc(85.71%+5.14px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="Z">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">Z</p>
    </div>
  );
}

function X() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(14.29%+0.86px)] right-[calc(71.43%+4.29px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="X">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">X</p>
    </div>
  );
}

function C() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(28.57%+1.71px)] right-[calc(57.14%+3.43px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="C">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">C</p>
    </div>
  );
}

function V() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(42.86%+2.57px)] right-[calc(42.86%+2.57px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="V">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">V</p>
    </div>
  );
}

function B() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(57.14%+3.43px)] right-[calc(28.57%+1.71px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="B">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">B</p>
    </div>
  );
}

function N() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(71.43%+4.29px)] right-[calc(14.29%+0.86px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="N">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">N</p>
    </div>
  );
}

function M() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(85.71%+5.14px)] right-0 rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="M">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">M</p>
    </div>
  );
}

function BottomRow() {
  return (
    <div className="absolute h-[43px] left-[58px] right-[57px] top-[116px]" data-name="Bottom Row">
      <Z />
      <X />
      <C />
      <V />
      <B />
      <N />
      <M />
    </div>
  );
}

function A() {
  return (
    <div className="absolute bg-white h-[43px] left-0 right-[calc(88.89%+5.33px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="A">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">A</p>
    </div>
  );
}

function S() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(11.11%+0.67px)] right-[calc(77.78%+4.67px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="S">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">S</p>
    </div>
  );
}

function D() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(22.22%+1.33px)] right-[calc(66.67%+4px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="D">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">D</p>
    </div>
  );
}

function F() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(33.33%+2px)] right-[calc(55.56%+3.33px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="F">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">F</p>
    </div>
  );
}

function G() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(44.44%+2.67px)] right-[calc(44.44%+2.67px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="G">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">G</p>
    </div>
  );
}

function H() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(55.56%+3.33px)] right-[calc(33.33%+2px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="H">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">H</p>
    </div>
  );
}

function J() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(66.67%+4px)] right-[calc(22.22%+1.33px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="J">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">J</p>
    </div>
  );
}

function K() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(77.78%+4.67px)] right-[calc(11.11%+0.67px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="K">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">K</p>
    </div>
  );
}

function L() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(88.89%+5.33px)] right-0 rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="L">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">L</p>
    </div>
  );
}

function MiddleRow() {
  return (
    <div className="absolute h-[43px] left-[21.75px] right-[17.25px] top-[62px]" data-name="Middle Row">
      <A />
      <S />
      <D />
      <F />
      <G />
      <H />
      <J />
      <K />
      <L />
    </div>
  );
}

function Q() {
  return (
    <div className="absolute bg-white h-[43px] left-0 right-[calc(90%+5.4px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="Q">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">Q</p>
    </div>
  );
}

function W() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(10%+0.6px)] right-[calc(80%+4.8px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="W">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">W</p>
    </div>
  );
}

function E() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(20%+1.2px)] right-[calc(70%+4.2px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="E">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">E</p>
    </div>
  );
}

function R() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(30%+1.8px)] right-[calc(60%+3.6px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="R">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">R</p>
    </div>
  );
}

function T() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(40%+2.4px)] right-[calc(50%+3px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="T">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">T</p>
    </div>
  );
}

function Y() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(50%+3px)] right-[calc(40%+2.4px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="Y">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">Y</p>
    </div>
  );
}

function U() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(60%+3.6px)] right-[calc(30%+1.8px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="U">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">U</p>
    </div>
  );
}

function I() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(70%+4.2px)] right-[calc(20%+1.2px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="I">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">I</p>
    </div>
  );
}

function O() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(80%+4.8px)] right-[calc(10%+0.6px)] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="O">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">O</p>
    </div>
  );
}

function P() {
  return (
    <div className="absolute bg-white h-[43px] left-[calc(90%+5.4px)] right-0 rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-0" data-name="P">
      <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[24px] text-center top-[calc(50%-14.5px)] uppercase whitespace-pre-wrap">P</p>
    </div>
  );
}

function TopRow() {
  return (
    <div className="absolute h-[43px] left-[5px] right-[6px] top-[8px]" data-name="Top Row">
      <Q />
      <W />
      <E />
      <R />
      <T />
      <Y />
      <U />
      <I />
      <O />
      <P />
    </div>
  );
}

function ShiftOn() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[32px] top-[calc(50%+0.5px)]" data-name="Shift On">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Shift On">
          <path d={svgPaths.p2545400} fill="var(--fill-0, #1F2024)" id="on" />
        </g>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute bg-white h-[43px] left-[3px] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-[116px] w-[42px]" data-name="Icon">
      <ShiftOn />
    </div>
  );
}

function Icon6() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[32px] top-1/2" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <g id="Union">
            <path d={svgPaths.p245cd200} fill="var(--fill-0, #1F2024)" />
            <path clipRule="evenodd" d={svgPaths.p29be3280} fill="var(--fill-0, #1F2024)" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Icon5() {
  return (
    <div className="absolute bg-[#c5c6cc] right-[3px] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] size-[42px] top-[116px]" data-name="Icon">
      <Icon6 />
    </div>
  );
}

function Alphabet() {
  return (
    <div className="backdrop-blur-[35px] h-[169px] overflow-clip relative shrink-0 w-full" data-name="Alphabet">
      <BottomRow />
      <MiddleRow />
      <TopRow />
      <Icon4 />
      <Icon5 />
    </div>
  );
}

function Mic() {
  return (
    <div className="absolute right-[18px] size-[42px] top-[64px]" data-name="Mic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
        <g id="Mic">
          <g id="Union">
            <path clipRule="evenodd" d={svgPaths.p3bed6000} fill="var(--fill-0, #494A50)" fillRule="evenodd" />
            <path d={svgPaths.p2b1c1400} fill="var(--fill-0, #494A50)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Emojis() {
  return (
    <div className="absolute left-[18px] size-[42px] top-[64px]" data-name="Emojis">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42 42">
        <g id="Emojis">
          <path clipRule="evenodd" d={svgPaths.pa138300} fill="var(--fill-0, #494A50)" fillRule="evenodd" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Space() {
  return (
    <div className="absolute bg-white h-[43px] left-[96px] right-[97px] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-[3px]" data-name="Space">
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[16px] text-center top-[calc(50%-9.5px)] tracking-[-0.32px] whitespace-pre-wrap">space</p>
    </div>
  );
}

function Return() {
  return (
    <div className="absolute bg-[#006ffd] h-[43px] right-[3px] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-[3px] w-[87px]" data-name="Return">
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-0 not-italic right-0 text-[16px] text-center text-white top-[calc(50%-9.5px)] tracking-[-0.32px] whitespace-pre-wrap">return</p>
    </div>
  );
}

function Component() {
  return (
    <div className="absolute bg-[#c5c6cc] h-[43px] left-[3px] rounded-[5px] shadow-[0px_1px_0px_0px_rgba(0,0,0,0.3)] top-[3px] w-[87px]" data-name="123">
      <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-0 not-italic right-0 text-[#1f2024] text-[16px] text-center top-[calc(50%-9.5px)] tracking-[-0.32px] whitespace-pre-wrap">123</p>
    </div>
  );
}

function Controller() {
  return (
    <div className="h-[124px] overflow-clip relative shrink-0 w-full" data-name="Controller">
      <div className="-translate-x-1/2 absolute bg-[#1f2024] h-[6px] left-1/2 rounded-[3px] top-[110px] w-[133px]" data-name="Home indicator" />
      <Mic />
      <Emojis />
      <Space />
      <Return />
      <Component />
    </div>
  );
}

function IOsKeyboardPortrait() {
  return (
    <div className="absolute backdrop-blur-[35px] bg-[#d4d6dd] bottom-0 content-stretch flex flex-col items-start left-0 overflow-clip right-0" data-name="iOS / Keyboard Portrait">
      <Alphabet />
      <Controller />
    </div>
  );
}

function SignUp() {
  return (
    <div className="absolute bg-white h-[812px] left-[476px] overflow-clip top-[170px] w-[375px]" data-name="Sign up">
      <IOsStatusBar1 />
      <LoginOptions1 />
      <IOsKeyboardPortrait />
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
    <div className="absolute backdrop-blur-[20px] h-[44px] left-0 right-0 top-0" data-name="iOS / Status Bar">
      <Action2 />
      <Container2 />
    </div>
  );
}

function Text7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center not-italic relative shrink-0 text-center whitespace-pre-wrap" data-name="Text">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[#1f2024] text-[16px] tracking-[0.08px] w-[327px]">Enter confirmation code</p>
      <div className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] text-[12px] tracking-[0.12px] w-[327px]">
        <p className="mb-0">A 4-digit code was sent to</p>
        <p>lucasscott3@email.com</p>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px relative" data-name="Text">
      <div className="flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1f2024] text-[14px] text-center">
        <p className="leading-[20px] whitespace-pre-wrap">1</p>
      </div>
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text8 />
    </div>
  );
}

function Field6() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content6 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c5c6cc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[48px]" data-name="Text Field">
      <Field6 />
    </div>
  );
}

function Text9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px relative" data-name="Text">
      <div className="h-[16px] relative shrink-0 w-0" data-name="Cursor">
        <div className="absolute inset-[-4.69%_-0.75px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.5 17.5">
            <path d="M0.75 0.75V16.75" id="Cursor" stroke="var(--stroke-0, #006FFD)" strokeLinecap="round" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text9 />
    </div>
  );
}

function Field7() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content7 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#006ffd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[48px]" data-name="Text Field">
      <Field7 />
    </div>
  );
}

function Text10() {
  return <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px" data-name="Text" />;
}

function Content8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text10 />
    </div>
  );
}

function Field8() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content8 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c5c6cc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField8() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[48px]" data-name="Text Field">
      <Field8 />
    </div>
  );
}

function Text11() {
  return <div className="content-stretch flex flex-[1_0_0] gap-px items-center min-h-px min-w-px" data-name="Text" />;
}

function Content9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative" data-name="Content">
      <Text11 />
    </div>
  );
}

function Field9() {
  return (
    <div className="h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] py-[12px] relative size-full">
          <Content9 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#c5c6cc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function TextField9() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[48px]" data-name="Text Field">
      <Field9 />
    </div>
  );
}

function CodeInput() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="Code input">
      <TextField6 />
      <TextField7 />
      <TextField8 />
      <TextField9 />
    </div>
  );
}

function EnterCode() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] h-[324px] items-center justify-center left-0 p-[24px] top-[44px] w-[375px]" data-name="Enter code">
      <Text7 />
      <CodeInput />
    </div>
  );
}

function ButtonTerciary() {
  return (
    <div className="content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[16px] py-[12px] relative rounded-[8px] shrink-0 w-[327px]" data-name="Button Terciary">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#006ffd] text-[12px]">Resend code</p>
    </div>
  );
}

function ButtonPrimary4() {
  return (
    <div className="bg-[#006ffd] content-stretch flex gap-[8px] h-[48px] items-center justify-center overflow-clip px-[16px] py-[12px] relative rounded-[12px] shrink-0 w-[327px]" data-name="Button Primary">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white">Continue</p>
    </div>
  );
}

function Actions() {
  return (
    <div className="absolute bottom-[288px] content-stretch flex flex-col gap-[12px] items-start left-0 p-[24px] right-0" data-name="Actions">
      <ButtonTerciary />
      <ButtonPrimary4 />
    </div>
  );
}

function Key() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d]" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">1</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">{` `}</p>
    </div>
  );
}

function Key1() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d]" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">2</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">ABC</p>
    </div>
  );
}

function Key2() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d]" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">3</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">DEF</p>
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[6px] items-start not-italic relative shrink-0 text-[#1f2024] text-center w-full whitespace-pre-wrap" data-name="Row">
      <Key />
      <Key1 />
      <Key2 />
    </div>
  );
}

function Key3() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d]" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">4</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">GHI</p>
    </div>
  );
}

function Key4() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d]" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">5</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">JKL</p>
    </div>
  );
}

function Key5() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d]" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">6</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">MNO</p>
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex gap-[6px] items-start not-italic relative shrink-0 text-[#1f2024] text-center w-full whitespace-pre-wrap" data-name="Row">
      <Key3 />
      <Key4 />
      <Key5 />
    </div>
  );
}

function Key6() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d]" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">7</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">PQRS</p>
    </div>
  );
}

function Key7() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d]" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">8</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">TUV</p>
    </div>
  );
}

function Key8() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d]" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">9</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">WXYZ</p>
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex gap-[6px] items-start not-italic relative shrink-0 text-[#1f2024] text-center w-full whitespace-pre-wrap" data-name="Row">
      <Key6 />
      <Key7 />
      <Key8 />
    </div>
  );
}

function Key9() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[4.6px] self-stretch" data-name="Key">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center p-[7px] relative size-full">
          <p className="flex-[1_0_0] font-['SF_Pro_Display:Regular',sans-serif] leading-[28px] min-h-px min-w-px not-italic relative text-[#494a50] text-[22px] text-center whitespace-pre-wrap">{` `}</p>
        </div>
      </div>
    </div>
  );
}

function Key10() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[46px] items-start min-h-px min-w-px not-italic overflow-clip relative rounded-[5px] shadow-[0px_1px_0px_0px_#898a8d] text-[#1f2024] text-center whitespace-pre-wrap" data-name="Key">
      <p className="font-['SF_Pro_Display:Regular',sans-serif] leading-[30px] relative shrink-0 text-[25px] w-full">0</p>
      <p className="font-['SF_Pro_Text:Bold',sans-serif] leading-[12px] relative shrink-0 text-[10px] tracking-[2px] w-full">{` `}</p>
    </div>
  );
}

function Key11() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[4.6px] self-stretch" data-name="Key">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center p-[7px] relative size-full">
          <p className="flex-[1_0_0] font-['SF_Pro_Display:Regular',sans-serif] leading-[28px] min-h-px min-w-px not-italic relative text-[#494a50] text-[22px] text-center whitespace-pre-wrap">􀆛</p>
        </div>
      </div>
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-full" data-name="Row">
      <Key9 />
      <Key10 />
      <Key11 />
    </div>
  );
}

function Keys() {
  return (
    <div className="backdrop-blur-[10px] bg-[#d4d6dd] relative shrink-0 w-full" data-name="Keys">
      <div className="content-stretch flex flex-col gap-[7px] items-start p-[6px] relative w-full">
        <Row />
        <Row1 />
        <Row2 />
        <Row3 />
      </div>
    </div>
  );
}

function Spacing() {
  return (
    <div className="h-[56px] relative shrink-0 w-full" data-name="Spacing">
      <div className="size-full" />
    </div>
  );
}

function HomeIndicator1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Home Indicator">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[9px] pt-px px-[120px] relative w-full">
          <div className="bg-[#1f2024] h-[5px] rounded-[5px] shrink-0 w-[134px]" data-name="Indicator" />
        </div>
      </div>
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="backdrop-blur-[10px] bg-[#d4d6dd] content-stretch flex flex-col items-start justify-end relative shrink-0 w-full" data-name="Home Indicator">
      <Spacing />
      <HomeIndicator1 />
    </div>
  );
}

function IOsKeyboardNumbers() {
  return (
    <div className="absolute bottom-0 content-stretch flex flex-col items-start left-0 right-0" data-name="iOS / Keyboard Numbers">
      <Keys />
      <HomeIndicator />
    </div>
  );
}

function ConfirmationCode() {
  return (
    <div className="absolute bg-white h-[812px] left-[907px] overflow-clip top-[170px] w-[375px]" data-name="Confirmation code">
      <IOsStatusBar2 />
      <EnterCode />
      <Actions />
      <IOsKeyboardNumbers />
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
    <div className="absolute backdrop-blur-[20px] bg-white h-[44px] left-0 right-0 top-0" data-name="iOS / Status Bar">
      <Action3 />
      <Container3 />
    </div>
  );
}

function IOsHomeIndicator() {
  return (
    <div className="absolute bottom-0 h-[34px] left-0 right-0" data-name="iOS / Home Indicator">
      <div className="-translate-x-1/2 absolute bg-[#1f2024] bottom-[8px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-name="Home Indicator" />
    </div>
  );
}

function NavBar() {
  return (
    <div className="absolute bg-white h-[56px] left-0 overflow-clip right-0 top-[44px]" data-name="Nav Bar">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-1/2 not-italic text-[#1f2024] text-[14px] text-center top-[calc(50%-8.5px)]">Settings</p>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <mask height="20" id="mask0_1_3568" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <path d={svgPaths.p7210a80} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3568)">
            <rect fill="var(--fill-0, #D4D6DD)" height="20" id="Fill" width="20" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Tab() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-h-px min-w-px relative" data-name="Tab 1">
      <Icon7 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#71727a] text-[10px] text-center tracking-[0.15px]">Chats</p>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <mask height="20" id="mask0_1_3525" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="18" x="1" y="0">
            <g id="Shape">
              <path d={svgPaths.p23730000} fill="var(--fill-0, #006FFD)" />
              <path d={svgPaths.p169fe80} fill="var(--fill-0, #006FFD)" />
            </g>
          </mask>
          <g mask="url(#mask0_1_3525)">
            <rect fill="var(--fill-0, #D4D6DD)" height="19.9995" id="Fill" width="19.9992" x="0.000488281" y="-0.00109863" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Tab1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-h-px min-w-px relative" data-name="Tab 2">
      <Icon8 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#71727a] text-[10px] text-center tracking-[0.15px]">Friends</p>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_3591)" id="Icon">
          <mask height="20" id="mask0_1_3591" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <path d={svgPaths.p189ea880} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3591)">
            <rect fill="var(--fill-0, #006FFD)" height="20" id="Fill" width="20" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3591">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Tab2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-h-px min-w-px relative" data-name="Tab 3">
      <Icon9 />
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1f2024] text-[10px] text-center">Settings</p>
    </div>
  );
}

function TabBar() {
  return (
    <div className="absolute bg-white bottom-0 content-stretch flex gap-[4px] h-[88px] items-start left-0 pb-[32px] pt-[16px] px-[16px] right-0" data-name="Tab bar">
      <Tab />
      <Tab1 />
      <Tab2 />
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] w-full whitespace-pre-wrap">Saved Messages</p>
    </div>
  );
}

function RightButton() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.9998">
        <g id="Right Button">
          <mask height="12" id="mask0_1_3529" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="2" y="0">
            <path clipRule="evenodd" d={svgPaths.p3443a800} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3529)">
            <rect fill="var(--fill-0, #8F9098)" height="11.9995" id="Fill" width="11.9995" x="0.000244131" y="-0.000823942" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ListItem() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <Content10 />
          <RightButton />
        </div>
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

function Content11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] w-full whitespace-pre-wrap">Recent Calls</p>
    </div>
  );
}

function RightButton1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.9998">
        <g id="Right Button">
          <mask height="12" id="mask0_1_3529" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="2" y="0">
            <path clipRule="evenodd" d={svgPaths.p3443a800} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3529)">
            <rect fill="var(--fill-0, #8F9098)" height="11.9995" id="Fill" width="11.9995" x="0.000244131" y="-0.000823942" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <Content11 />
          <RightButton1 />
        </div>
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

function Content12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] w-full whitespace-pre-wrap">Devices</p>
    </div>
  );
}

function RightButton2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.9998">
        <g id="Right Button">
          <mask height="12" id="mask0_1_3529" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="2" y="0">
            <path clipRule="evenodd" d={svgPaths.p3443a800} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3529)">
            <rect fill="var(--fill-0, #8F9098)" height="11.9995" id="Fill" width="11.9995" x="0.000244131" y="-0.000823942" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <Content12 />
          <RightButton2 />
        </div>
      </div>
    </div>
  );
}

function Divider3() {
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

function Content13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] w-full whitespace-pre-wrap">Notifications</p>
    </div>
  );
}

function RightButton3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.9998">
        <g id="Right Button">
          <mask height="12" id="mask0_1_3529" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="2" y="0">
            <path clipRule="evenodd" d={svgPaths.p3443a800} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3529)">
            <rect fill="var(--fill-0, #8F9098)" height="11.9995" id="Fill" width="11.9995" x="0.000244131" y="-0.000823942" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <Content13 />
          <RightButton3 />
        </div>
      </div>
    </div>
  );
}

function Divider4() {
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

function Content14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] w-full whitespace-pre-wrap">Appearance</p>
    </div>
  );
}

function RightButton4() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.9998">
        <g id="Right Button">
          <mask height="12" id="mask0_1_3529" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="2" y="0">
            <path clipRule="evenodd" d={svgPaths.p3443a800} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3529)">
            <rect fill="var(--fill-0, #8F9098)" height="11.9995" id="Fill" width="11.9995" x="0.000244131" y="-0.000823942" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ListItem4() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <Content14 />
          <RightButton4 />
        </div>
      </div>
    </div>
  );
}

function Divider5() {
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

function Content15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] w-full whitespace-pre-wrap">Language</p>
    </div>
  );
}

function RightButton5() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.9998">
        <g id="Right Button">
          <mask height="12" id="mask0_1_3529" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="2" y="0">
            <path clipRule="evenodd" d={svgPaths.p3443a800} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3529)">
            <rect fill="var(--fill-0, #8F9098)" height="11.9995" id="Fill" width="11.9995" x="0.000244131" y="-0.000823942" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ListItem5() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <Content15 />
          <RightButton5 />
        </div>
      </div>
    </div>
  );
}

function Divider6() {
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

function Content16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] w-full whitespace-pre-wrap">{`Privacy & Security`}</p>
    </div>
  );
}

function RightButton6() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.9998">
        <g id="Right Button">
          <mask height="12" id="mask0_1_3529" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="2" y="0">
            <path clipRule="evenodd" d={svgPaths.p3443a800} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3529)">
            <rect fill="var(--fill-0, #8F9098)" height="11.9995" id="Fill" width="11.9995" x="0.000244131" y="-0.000823942" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ListItem6() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <Content16 />
          <RightButton6 />
        </div>
      </div>
    </div>
  );
}

function Divider7() {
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

function Content17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1f2024] text-[14px] w-full whitespace-pre-wrap">Storage</p>
    </div>
  );
}

function RightButton7() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Right Button">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 11.9998">
        <g id="Right Button">
          <mask height="12" id="mask0_1_3529" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="8" x="2" y="0">
            <path clipRule="evenodd" d={svgPaths.p3443a800} fill="var(--fill-0, #006FFD)" fillRule="evenodd" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3529)">
            <rect fill="var(--fill-0, #8F9098)" height="11.9995" id="Fill" width="11.9995" x="0.000244131" y="-0.000823942" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ListItem7() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <Content17 />
          <RightButton7 />
        </div>
      </div>
    </div>
  );
}

function Settings() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] items-start left-0 p-[24px] top-[253px] w-[375px]" data-name="Settings">
      <ListItem />
      <Divider1 />
      <ListItem1 />
      <Divider2 />
      <ListItem2 />
      <Divider3 />
      <ListItem3 />
      <Divider4 />
      <ListItem4 />
      <Divider5 />
      <ListItem5 />
      <Divider6 />
      <ListItem6 />
      <Divider7 />
      <ListItem7 />
    </div>
  );
}

function Avatar2() {
  return (
    <div className="absolute inset-[15%_12.5%_-37.2%_12.5%]" data-name="Avatar">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60.0001 97.7624">
        <g id="Avatar">
          <path d={svgPaths.pe79d900} fill="var(--fill-0, #B4DBFF)" id="Rectangle 1" />
          <circle cx="30.0001" cy="16" fill="var(--fill-0, #B4DBFF)" id="Ellipse 1" r="16" />
        </g>
      </svg>
    </div>
  );
}

function Avatar1() {
  return (
    <div className="bg-[#eaf2ff] col-1 ml-0 mt-0 overflow-clip relative rounded-[32px] row-1 size-[80px]" data-name="Avatar">
      <Avatar2 />
    </div>
  );
}

function Edit1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[10px] top-1/2" data-name="Edit">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="Edit">
          <mask height="10" id="mask0_1_3547" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="10" x="0" y="0">
            <path d={svgPaths.p1bb76200} fill="var(--fill-0, #006FFD)" id="Shape" />
          </mask>
          <g mask="url(#mask0_1_3547)">
            <rect fill="var(--fill-0, white)" height="10" id="Fill" width="10" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Edit() {
  return (
    <div className="bg-[#006ffd] col-1 ml-[57.5px] mt-[58px] overflow-clip relative rounded-[40px] row-1 size-[24px]" data-name="Edit">
      <Edit1 />
    </div>
  );
}

function Avatar() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0" data-name="Avatar">
      <Avatar1 />
      <Edit />
    </div>
  );
}

function Name() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-center" data-name="Name">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[#1f2024] text-[16px] tracking-[0.08px]">Lucas Scott</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] text-[12px] tracking-[0.12px]">@lucasscott3</p>
    </div>
  );
}

function ProfileInfo() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-center justify-center left-px px-[140px] py-[8px] top-[100px] w-[374px]" data-name="Profile info">
      <Avatar />
      <Name />
    </div>
  );
}

function Overlay() {
  return <div className="absolute bg-[#1f2024] inset-[-0.11px_0_0.11px_0] opacity-85" data-name="Overlay" />;
}

function Content18() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center not-italic p-[8px] relative text-center w-full whitespace-pre-wrap">
          <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[#1f2024] text-[16px] tracking-[0.08px] w-full">Log out</p>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#71727a] text-[12px] tracking-[0.12px] w-full">{`Are you sure you want to log out? You'll need to login again to use the app.`}</p>
        </div>
      </div>
    </div>
  );
}

function Action4() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[12px]" data-name="Action 1">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#006ffd] text-[12px]">Cancel</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#006ffd] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Action5() {
  return (
    <div className="bg-[#006ffd] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[12px]" data-name="Action 2">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative size-full">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white">Log out</p>
        </div>
      </div>
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Actions">
      <Action4 />
      <Action5 />
    </div>
  );
}

function Component2ButtonDialog() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col gap-[20px] items-center left-1/2 p-[16px] rounded-[16px] top-1/2 w-[300px]" data-name="2-Button Dialog">
      <Content18 />
      <Actions1 />
    </div>
  );
}

function LogOut() {
  return (
    <div className="absolute bg-white h-[812px] left-[1338px] overflow-clip top-[170.11px] w-[375px]" data-name="Log out">
      <IOsStatusBar3 />
      <IOsHomeIndicator />
      <NavBar />
      <TabBar />
      <Settings />
      <ProfileInfo />
      <Overlay />
      <Component2ButtonDialog />
    </div>
  );
}

export default function Login() {
  return (
    <div className="bg-[#f8f9fe] relative size-full" data-name="Login">
      <Header />
      <Login1 />
      <SignUp />
      <ConfirmationCode />
      <LogOut />
    </div>
  );
}