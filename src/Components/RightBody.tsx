
import ChartInputBox from "./ChartInputBox";
import MainchatArea from "./MainchatArea";
import MainTopHeader from "./MainTopHeader";
import type { MainTopHeaderProps } from "../utils/propsType";

export default function RightBody({
  onToggle,
  rightBodyRef,
  activeConversationID,
  conversationsData,
  onChat,
  waitingRes,
}: MainTopHeaderProps) {
  let showLoading = false;
    if(waitingRes && activeConversationID){
      showLoading = waitingRes.includes(activeConversationID)
    }
  return (
    <>
      <div className="rightBodyMain" ref={rightBodyRef}>
        <MainTopHeader onToggle={onToggle} />
        <MainchatArea
          currentConversation={
           conversationsData && activeConversationID ? conversationsData[activeConversationID] : null
          }
          isLoading={showLoading}
          onQuestionAsk={onChat} 
        />
        <ChartInputBox onQuestionAsk={onChat} />
      </div>
    </>
  );
}
