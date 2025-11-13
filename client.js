
// client should send HTTP method and URL based on the option selected

function prepareRequest() {
  const selected = document.querySelector('#choice').value
  if (selected === 'log_error') {
    sendRequest('POST', '/log_error')
  }
  else if (selected === 'log_warning') {
    sendRequest('POST', '/log_warning')
  }
  else if (selected === 'get_errors') {
    sendRequest('GET', '/errors')
  }
  else if (selected === 'get_warnings') {
    sendRequest('GET', '/warnings')
  }
  else if (selected === 'get_all') {
    sendRequest('GET', '/all')
  }
}

function sendRequest(method, path) {
  const request = new XMLHttpRequest()
  request.open(method, "http://127.0.0.1:3000" + path, true)
  request.onload = function () {
    if (request.status >= 200 && request.status < 300) {
      // set the inner text of the paragraph element with id="text" to the response from the server
      document.querySelector('#text').innerText = this.response
    } else {
      document.querySelector('#text').innerText = `Error: HTTP ${request.status}`
    }
  }
  request.send()
}