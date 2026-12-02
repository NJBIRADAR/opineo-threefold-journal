/** Dialling codes offered on the subscribe form; India first, then alphabetical. */
export const COUNTRY_CODES: { country: string; code: string }[] = [
  { country: "India", code: "+91" },
  ...[
    ["Afghanistan", "+93"], ["Argentina", "+54"], ["Australia", "+61"], ["Austria", "+43"], ["Bahrain", "+973"],
    ["Bangladesh", "+880"], ["Belgium", "+32"], ["Bhutan", "+975"], ["Brazil", "+55"], ["Canada", "+1"],
    ["China", "+86"], ["Denmark", "+45"], ["Egypt", "+20"], ["Fiji", "+679"], ["Finland", "+358"], ["France", "+33"],
    ["Germany", "+49"], ["Greece", "+30"], ["Hong Kong", "+852"], ["Indonesia", "+62"], ["Ireland", "+353"],
    ["Israel", "+972"], ["Italy", "+39"], ["Japan", "+81"], ["Kenya", "+254"], ["Kuwait", "+965"], ["Malaysia", "+60"],
    ["Maldives", "+960"], ["Mauritius", "+230"], ["Mexico", "+52"], ["Myanmar", "+95"], ["Nepal", "+977"],
    ["Netherlands", "+31"], ["New Zealand", "+64"], ["Nigeria", "+234"], ["Norway", "+47"], ["Oman", "+968"],
    ["Pakistan", "+92"], ["Philippines", "+63"], ["Poland", "+48"], ["Portugal", "+351"], ["Qatar", "+974"],
    ["Russia", "+7"], ["Saudi Arabia", "+966"], ["Singapore", "+65"], ["South Africa", "+27"], ["South Korea", "+82"],
    ["Spain", "+34"], ["Sri Lanka", "+94"], ["Sweden", "+46"], ["Switzerland", "+41"], ["Thailand", "+66"],
    ["Turkey", "+90"], ["Uganda", "+256"], ["Ukraine", "+380"], ["United Arab Emirates", "+971"],
    ["United Kingdom", "+44"], ["United States", "+1"], ["Vietnam", "+84"],
  ].map(([country, code]) => ({ country: country!, code: code! })),
];
