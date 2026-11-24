
  var numberOfDrumButtons = document.querySelectorAll(".drum").length;

  for (var i = 0; i < numberOfDrumButtons; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click", function () {
      this.style.color = "darkblue";
      
      var buttonInnerHTML = this.innerHTML;
      handleClick(buttonInnerHTML);
      addButtonAnimation(buttonInnerHTML);

  
  });
  }
  document.addEventListener("keydown", function(event){
    const key = event.key.toLowerCase();
    if (event.repeat || !/^[wasdjkl]$/.test(key)) return;
    handleClick(key);
    addButtonAnimation(key);
  });

  function handleClick(key){
          switch (key) {
        case "w":
          var audio = new Audio("sounds/crash.mp3");
          audio.play();
          break;
        case "a":
          var audio = new Audio("sounds/kick-bass.mp3");
          audio.play();
          break;
        case "s":
          var audio = new Audio("sounds/snare.mp3");
          audio.play();
          break;
        case "d":
          var audio = new Audio("sounds/tom-1.mp3");
          audio.play();
          break;
        case "j":
          var audio = new Audio("sounds/tom-2.mp3");
          audio.play();
          break;
        case "k":
          var audio = new Audio("sounds/tom-3.mp3");
          audio.play();
          break;
        case "l":
          var audio = new Audio("sounds/tom-4.mp3");
          audio.play();
          break;
        default:
          console.log(key);
      }
  }

  function addButtonAnimation(currentKey){
    var activeKeyButton = document.querySelector("." + currentKey);
    if (!activeKeyButton) return;
    activeKeyButton.classList.add("pressed");
    setTimeout(function(){
      activeKeyButton.classList.remove("pressed");
    },200)
  }
