const openChatBtn = document.querySelectorAll('.open-chat-btn');
openChatBtn.forEach(btn =>{
    btn.addEventListener('click', function(){
        const chatContaienr = initChatSystem('Shop demo');

        document.body.appendChild(chatContaienr);
    })
})

function closeChat(){
    document.querySelector('.shop-chat-block').remove();
    console.log('done removed')
}
function sendMessage(){
    const messageTxt= getInputMessageValue()
    const messageElement = createToMessage(messageTxt);
    addMessageToContent(messageElement);
}

document.body.addEventListener("click", function(e) {
  const btn = e.target.closest(".close-chat");

  const sendMess = e.target.closest('#send-message');

  if(btn){
    closeChat();
  }
  if(sendMess){
    sendMessage();
    console.log('done sent')
  }
});

