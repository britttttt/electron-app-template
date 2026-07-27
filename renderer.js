const information = document.getElementById('info')
information.innerText = `This app is using Chrome (v${versions.chrome()}), Node.js (v${versions.node()}), and Electron (v${versions.electron()})`

const closeButton = document.getElementById('close-btn')
closeButton.addEventListener('click', async () => {
  await window.windowControls.closeApp()
})

const func = async () => {
  const response = await window.versions.ping()
  console.log(response) // prints out 'pong'
}

func()