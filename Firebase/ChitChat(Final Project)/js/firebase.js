// Supply your own authorized project configuration before loading this file.
var firebaseConfig = window.CHAT_FIREBASE_CONFIG;
if (firebaseConfig) {
  firebase.initializeApp(firebaseConfig);
  firebase.analytics();

firebase.database().ref('/chats').once('value').then(function(snapshot) {
  $.each(snapshot.val(), function(idx, obj) {
      var item = $('<li>').html('<div class="row msg_container"><div class="col-xs-12 col-md-12"><div class="messages base_sent"><p></p></div></div></div>');
      item.find('p').text(String(obj.user) + ' : ' + String(obj.message));
      $('#messages').append(item);
  });
   var chatwindow=$('#messages');
         chatwindow.scrollTop(chatwindow[0].scrollHeight);
});

firebase.database().ref('/chats').on("child_added", function(snap) {
  var item = $('<li>').html('<div class="row msg_container"><div class="col-xs-12 col-md-12"><div class="messages base_sent"><p></p></div></div></div>');
  item.find('p').text(String(snap.val().user) + ' : ' + String(snap.val().message));
  $('#messages').append(item);
     var chatwindow=$('#messages');
         chatwindow.scrollTop(chatwindow[0].scrollHeight);
});


}

function sendMessage() {
      if (!firebaseConfig) { alert("Configure your own Firebase project before sending messages."); return false; }
      if($('#m').val()) {
          // Send Message 
            var date = new Date();
            var postData = {
              user: $.cookie("username"),
              message: $('#m').val(),
              datetime : date
            };

             // Get a key for a new Post.
              var newPostKey = firebase.database().ref().child('chats').push().key;

              // Write the new post's data simultaneously in the posts list and the user's post list.
              var updates = {};
              updates['/chats/' + newPostKey] = postData;
              firebase.database().ref().update(updates);

              $('#m').val('');
              return false;
        } else {
          alert("Please enter message");
          return false;
        }
}
