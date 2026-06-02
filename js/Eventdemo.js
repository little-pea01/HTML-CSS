import {printLog} from './printLog.js'

    document.querySelector('#bt1').addEventListener('click',() => {
      printLog("按钮1被点击")
    })
    document.querySelector('#bt1').onclick = function(){
      printLog("事件1")
    }
    document.querySelector('#bt2').onclick = function(){
      printLog("按钮2被点击")
    }