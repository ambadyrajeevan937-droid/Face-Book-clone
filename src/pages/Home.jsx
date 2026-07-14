import "./home.css";

import {
  FaFacebook,
  FaHome,
  FaUserFriends,
  FaStore,
  FaBell,
  FaFacebookMessenger,
  FaSearch,
  FaUsers,
  FaVideo,
  FaBookmark,
  FaFlag,
  FaRobot,
  FaWhatsapp,
  FaInstagram,
  FaShoppingBag,
  FaGamepad,
} from "react-icons/fa";

import {
  MdOndemandVideo,
  MdGroups,
  MdMenu,
  MdEvent,
  MdOutlineFeed,
  MdOutlineShoppingBag,
} from "react-icons/md";

import {
  BsGrid3X3GapFill
} from "react-icons/bs";

import hero from "../assets/story.jpg";
import profile from "../assets/facebook.png";

import story1 from "../assets/story1.jpg";
import story2 from "../assets/story2.jpg";
import story3 from "../assets/story3.jpg";
import story4 from "../assets/story4.jpg";
import story5 from "../assets/story5.jpg";
import story6 from "../assets/story6.jpg";
import story7 from "../assets/story7.jpg";
import story8 from "../assets/story8.jpg";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MdVideoCall } from "react-icons/md";
import { FaRegImages } from "react-icons/fa";
import { BsEmojiSmile } from "react-icons/bs";
import {
  FaCog,
  FaQuestionCircle,
  FaExclamationCircle,
  FaMoon,
  FaSignOutAlt,
  FaChevronRight,
  FaUserCircle
} from "react-icons/fa";
function Home() {
  const storiesRef = useRef(null);

const scrollLeft = () => {
  storiesRef.current.scrollBy({
    left: -350,
    behavior: "smooth",
  });
};

const scrollRight = () => {
  storiesRef.current.scrollBy({
    left: 350,
    behavior: "smooth",
  });
};
 const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("user");

  window.location.href = "/";
};


const [showMore, setShowMore] = useState(false);
const [showMenu, setShowMenu] = useState(false);
const [showMessenger, setShowMessenger] = useState(false);
const [showNotification, setShowNotification] = useState(false);
const [likes, setLikes] = useState([false, false, false, false, false]);
const stories = [
  { image: story1, name: "Rahul Raj" },
  { image: story2, name: "Arjun Raj" },
  { image: story3, name: "Abhijith" },
  { image: story4, name: "Nazeem" },
  { image: story5, name: "Vishnu" },
  { image: story6, name: "Akhil" },
  { image: story7, name: "Rohith" },
  { image: story8, name: "Jithin" },
];
const [showProfileMenu, setShowProfileMenu] = useState(false);
  return (
    <div className="home">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="nav-left">

          <FaFacebook className="fb-logo" />

          <input
            type="text"
            className="search"
            placeholder="Search Facebook"
          />

        </div>

        <div className="nav-center">

          <div className="nav-icon active">
            <FaHome />
          </div>

          <div className="nav-icon">
            <MdOndemandVideo />
          </div>

          <div className="nav-icon">
            <FaStore />
          </div>

          <div className="nav-icon">
            <MdGroups />
          </div>

          <div className="nav-icon">
            <FaUserFriends />
          </div>

        </div>

        <div className="nav-right">

         <div
  className="circle"
  onClick={()=>{
      setShowMenu(!showMenu);
      setShowMessenger(false);
      setShowNotification(false);
  }}
>
  <BsGrid3X3GapFill />
</div>

         <div
  className="circle"
  onClick={()=>{
      setShowMessenger(!showMessenger);
      setShowNotification(false);
      setShowMenu(false);
  }}
>
  <FaFacebookMessenger />
</div>
          <div
    className="circle"
    onClick={() => {
        setShowNotification(!showNotification);
        setShowMessenger(false);
        setShowMenu(false);
    }}
>
    <FaBell />
</div>

          <img
    src={profile}
    alt=""
    className="profile"
    onClick={()=>{
        setShowProfileMenu(!showProfileMenu);
        setShowMenu(false);
        setShowMessenger(false);
        setShowNotification(false);
    }}
/>

        </div>

      </nav>
      {showProfileMenu && (

<div className="profile-popup">

    <div className="profile-card">

        <div className="profile-info">
            <img src={profile} alt="" />
            <h3>Ambady Rajeevan</h3>
        </div>

        <hr />

        <button className="all-profile-btn">
            <FaUserCircle />
            <span>See all profiles</span>
        </button>

    </div>

 <div className="profile-menu-item">
    <div className="menu-left">
        <FaCog className="menu-icon" />
        <span>Settings & privacy</span>
    </div>

    <FaChevronRight />
</div>

    <div className="profile-menu-item">
    <div className="menu-left">
        <FaQuestionCircle className="menu-icon" />
        <span>Help & support</span>
    </div>

    <FaChevronRight />
</div>

   <div className="profile-menu-item">
    <div className="menu-left">
        <FaExclamationCircle className="menu-icon" />
        <span>Report a problem</span>
    </div>

    <FaChevronRight />
</div>

   <div className="profile-menu-item">
    <div className="menu-left">
        <FaMoon className="menu-icon" />
        <span>Display & accessibility</span>
    </div>

    <FaChevronRight />
</div>

<div className="profile-menu-item" onClick={handleLogout}>
  <div className="menu-left">
    <FaSignOutAlt className="menu-icon" />
    <span>Log out</span>
  </div>
</div>

    <p className="profile-footer">
        Privacy · Terms · Advertising · Ad choices · Cookies · More
    </p>

</div>

)}

      {/* ================= BODY ================= */}
{showMessenger && (

<div className="messenger-popup">

    <div className="messenger-header">

        <h2>Chats</h2>

        <div className="messenger-icons">

            <div className="header-icon">⋯</div>

            <div className="header-icon">⛶</div>

            <div className="header-icon">✎</div>

        </div>

    </div>

    <div className="messenger-search">

        <input
            type="text"
            placeholder="Search Messenger"
        />

    </div>

    <div className="messenger-tabs">

        <button className="tab active">
            All
        </button>

        <button className="tab">
            Unread
        </button>

        <button className="tab">
            Groups
        </button>

        <button className="tab">
            Communities
        </button>

    </div>

   {/* Chat List */}

<div className="chat-list">

    <div className="chat-item">
        <img src={profile} alt="" className="chat-profile" />
        <div className="chat-details">
            <h4>Marketplace</h4>
            <p>4 new messages • 5w</p>
        </div>
    </div>

    <div className="chat-item">
        <img src={profile} alt="" className="chat-profile" />
        <div className="chat-details">
            <h4>Chandran Velayudhan</h4>
            <p>🔥 • 19w</p>
        </div>
    </div>

    <div className="chat-item">
        <img src={profile} alt="" className="chat-profile" />
        <div className="chat-details">
            <h4>Abhijith Abhi</h4>
            <p>Messages are end-to-end encrypted • 21w</p>
        </div>
    </div>

    <div className="chat-item">
        <img src={profile} alt="" className="chat-profile" />
        <div className="chat-details">
            <h4>Reshmi Jishnu</h4>
            <p>Hello 👋 • 1d</p>
        </div>
    </div>

    <div className="chat-item">
        <img src={profile} alt="" className="chat-profile" />
        <div className="chat-details">
            <h4>Rahul Raj</h4>
            <p>See you tomorrow • 2h</p>
        </div>
    </div>

    <div className="chat-item">
        <img src={profile} alt="" className="chat-profile" />
        <div className="chat-details">
            <h4>Nazeem Nazeer</h4>
            <p>How's everything? • 4h</p>
        </div>
    </div>

    <div className="chat-item">
        <img src={profile} alt="" className="chat-profile" />
        <div className="chat-details">
            <h4>Unni Venu</h4>
            <p>Message unavailable • 2d</p>
        </div>
    </div>

   

</div>

<div className="messenger-footer">
    <button>See all in Messenger</button>
</div>

</div>


)}
{showNotification && (

<div className="notification-popup">

    {/* Header */}

    <div className="notification-header">

        <h2>Notifications</h2>

        <div className="notification-menu">

            <div className="notification-icon">
                ⋯
            </div>

        </div>

    </div>

    {/* Tabs */}

    <div className="notification-tabs">

        <button className="notification-tab active">
            All
        </button>

        <button className="notification-tab">
            Unread
        </button>

    </div>

{/* ================= FRIEND REQUEST ================= */}

<div className="notification-content">

    <div className="notification-section">

       
        

  </div>

{/* ================= EARLIER ================= */}

<div className="notification-section">

    <div className="section-title">

        <h3>Earlier</h3>

        <span>See all</span>

    </div>

    <div className="notification-item">

        <img src={profile} alt="" className="notify-profile"/>

        <div className="notify-info">

            <p>
                <strong>Ambady Rajeevan</strong> commented on your photo.
            </p>

            <small>2h</small>

        </div>

        <span className="blue-dot"></span>

    </div>

    <div className="notification-item">

        <img src={profile} alt="" className="notify-profile"/>

        <div className="notify-info">

            <p>
                <strong>Rahul Raj</strong> liked your post.
            </p>

            <small>5h</small>

        </div>

        <span className="blue-dot"></span>

    </div>

    <div className="notification-item">

        <img src={profile} alt="" className="notify-profile"/>

        <div className="notify-info">

            <p>
                <strong>Gayathri Achu</strong> mentioned you in a comment.
            </p>

            <small>Yesterday</small>

        </div>

        <span className="blue-dot"></span>

    </div>

    <div className="notification-item">

        <img src={profile} alt="" className="notify-profile"/>

        <div className="notify-info">

            <p>
                <strong>Marketplace</strong> has new items near you.
            </p>

            <small>2d</small>

        </div>

    </div>

    <div className="notification-item">

        <img src={profile} alt="" className="notify-profile"/>

        <div className="notify-info">

            <p>
                <strong>Family Group</strong> added 5 new photos.
            </p>

            <small>3d</small>

        </div>

    </div>

    <div className="notification-item">

        <img src={profile} alt="" className="notify-profile"/>

        <div className="notify-info">

            <p>
                <strong>Facebook</strong> memories from 2 years ago.
            </p>

            <small>1w</small>

        </div>

    </div>

</div>
{/* ================= PEOPLE YOU MAY KNOW ================= */}

<div className="notification-section">

    <div className="section-title">

        <h3>People you may know</h3>

        <span>See all</span>

    </div>

    <div className="notification-item">

        <img
            src={profile}
            alt=""
            className="notify-profile"
        />

        <div className="notify-info">

            <p>

                <strong>Arjun Raj</strong> is a suggested friend.

            </p>

            <small>20 mutual friends</small>

        </div>

    </div>

    <div className="notification-item">

        <img
            src={profile}
            alt=""
            className="notify-profile"
        />

        <div className="notify-info">

            <p>

                <strong>Anand Kumar</strong> is a suggested friend.

            </p>

            <small>15 mutual friends</small>

        </div>

    </div>

</div>

{/* ================= SEE PREVIOUS ================= */}

<div className="previous-btn">

    <button>

        See previous notifications

    </button>

</div>
</div>
</div>

)}

      <div className="body">
        {showMenu && (
<div className="facebook-menu">

  {/* LEFT MENU */}

  <div className="menu-left">

    <h1>Menu</h1>

    <input
      type="text"
      placeholder="Search menu"
      className="menu-search"
    />

    {/* SOCIAL */}

    <div className="menu-section">

      <h2>Social</h2>

      <div className="menu-item">
        <FaUsers className="menu-icon"/>
        <div>
          <h4>Friends</h4>
          <p>Search for friends you may know.</p>
        </div>
      </div>

      <div className="menu-item">
        <MdGroups className="menu-icon"/>
        <div>
          <h4>Groups</h4>
          <p>Connect with communities.</p>
        </div>
      </div>

      <div className="menu-item">
        <MdEvent className="menu-icon"/>
        <div>
          <h4>Events</h4>
          <p>Discover nearby events.</p>
        </div>
      </div>

      <div className="menu-item">
        <MdOutlineFeed className="menu-icon"/>
        <div>
          <h4>Feeds</h4>
          <p>See posts from Pages.</p>
        </div>
      </div>

      <div className="menu-item">
        <FaBookmark className="menu-icon"/>
        <div>
          <h4>Saved</h4>
          <p>Your saved posts.</p>
        </div>
      </div>

    </div>

    <hr />

    {/* SHOPPING */}

    <div className="menu-section">

      <h2>Shopping</h2>

      <div className="menu-item">
        <FaStore className="menu-icon"/>
        <div>
          <h4>Marketplace</h4>
          <p>Buy and sell locally.</p>
        </div>
      </div>

      <div className="menu-item">
        <FaShoppingBag className="menu-icon"/>
        <div>
          <h4>Orders & Payments</h4>
          <p>Track your orders.</p>
        </div>
      </div>

    </div>

    <hr />

    {/* MORE FROM META */}

    <div className="menu-section">

      <h2>More from Meta</h2>

      <div className="menu-item">
        <FaRobot className="menu-icon"/>
        <div>
          <h4>Meta AI</h4>
          <p>Create and ask anything.</p>
        </div>
      </div>

      <div className="menu-item">
        <FaInstagram className="menu-icon"/>
        <div>
          <h4>Instagram</h4>
          <p>Photos and videos.</p>
        </div>
      </div>

      <div className="menu-item">
        <FaWhatsapp className="menu-icon"/>
        <div>
          <h4>WhatsApp</h4>
          <p>Private messaging.</p>
        </div>
      </div>

      <div className="menu-item">
        <FaVideo className="menu-icon"/>
        <div>
          <h4>Watch</h4>
          <p>Videos from creators.</p>
        </div>
      </div>

      <div className="menu-item">
        <FaGamepad className="menu-icon"/>
        <div>
          <h4>Gaming Video</h4>
          <p>Watch live gaming.</p>
        </div>
      </div>

    </div>

  </div>

  {/* RIGHT PANEL */}

  <div className="menu-right">

    <h2>Create</h2>

<div className="create-item">
    <span>📝</span>
    <p>Post</p>
</div>
<div className="create-item">
    <span>📖</span>
    <p>Story</p>
</div>
<div className="create-item">
    <span>🎬</span>
    <p>Reel</p>
</div>    <div className="create-item">👥 Group</div>
<div className="create-item">
    <span>👥</span>
    <p>Group</p>
</div>
<div className="create-item">
    <span>📅</span>
    <p>Event</p>
</div>

<div className="create-item">
    <span>📄</span>
    <p>Page</p>
</div>
<div className="create-item">
    <span>📢</span>
    <p>Ad</p>
</div>

<div className="create-item">
    <span>🛒</span>
    <p>Marketplace Listing</p>
</div>
  </div>

</div>
)}

        {/* ================= LEFT SIDEBAR ================= */}
{/* ================= LEFT SIDEBAR ================= */}

<div className="left-sidebar">

  <div className="menu">
    <img src={profile} alt="" />
    <span className="menu-text">Ambady Rajeevan</span>
  </div>

  <div className="menu">🤖 Meta AI</div>
  <div className="menu">👥 Friends</div>
  <div className="menu">🕒 Memories</div>
  <div className="menu">📌 Saved</div>
  <div className="menu">👨‍👩‍👧 Groups</div>
  <div className="menu">📰 Feeds</div>
  <div className="menu">📅 Events</div>
  <div className="menu">🎬 Reels</div>
  <div className="menu">🛒 Marketplace</div>
  <div className="menu">📊 Ads Manager</div>
  <div className="menu">🎁 Birthdays</div>
  <div className="menu">🤖Chat with AIs</div>

  {showMore && (
    <>
      <div className="menu">💬 Messenger</div>
      <div className="menu">🎮 Gaming Video</div>
      <div className="menu">👶 Messenger Kids</div>
      <div className="menu">💳 Orders and Payments</div>
      <div className="menu">📄 Pages</div>
      <div className="menu">🎮 Play Games</div>
    </>
  )}

  <div
    className="menu see-more"
    onClick={() => setShowMore(!showMore)}
  >
    {showMore ? "▲ See less" : "▼ See more"}
  </div>

  {/* Footer */}
  <div className="left-footer">
    <a href="/">Privacy</a> ·
    <a href="/"> Terms</a> ·
    <a href="/"> Advertising</a> ·
    <a href="/"> Ad choices</a> ·
    <a href="/"> Cookies</a> ·
    <a href="/"> More</a>
  </div>

</div>

        {/* ===== CENTER STARTS IN PART 2 ===== */}

                {/* ================= CENTER ================= */}

        <div className="center">

          {/* ===== Create Post ===== */}

      <div className="create-post">

  <img
    src={profile}
    alt=""
    className="profile"
  />

  <input
    type="text"
    placeholder="What's on your mind, Ambady?"
  />

  <div className="post-icons">
    <MdVideoCall className="video-icon" />
    <FaRegImages className="photo-icon" />
    <BsEmojiSmile className="emoji-icon" />
  </div>

</div>

          {/* ===== Stories ===== */}
<div className="stories-wrapper">



  <div className="stories" ref={storiesRef}>

    <div className="story create">
  <img src={hero} alt="Create Story" />

  <button>+</button>

  <p className="create-story-text">
    Create Story
  </p>
</div>
    {stories.map((story, index) => (
      <div className="story" key={index}>

        <img src={story.image} alt={story.name} />

        <div className="story-profile">
          <img src={profile} alt="" />
        </div>

        <p className="story-name">{story.name}</p>
        

      </div>
    ))}

  </div>

  <button
    className="scroll-btn right"
    onClick={scrollRight}
  >
    ❯
  </button>

</div>

          {/* ===== First Post ===== */}

          <div className="post">

            <div className="post-header">

              <img
                src={profile}
                alt=""
                className="profile"
              />

              <div>

                <h4>Ambady Rajeevan</h4>

                <small>1 hr · 🌍</small>

              </div>

              <div className="post-menu">
                ⋯
              </div>

            </div>

            <p>
              Welcome to my Facebook Clone ❤️
            </p>

            <img
              src={hero}
              alt=""
              className="post-image"
            />

            <div className="post-actions">

             <div
  className={`action ${likes[0] ? "liked" : ""}`}
  onClick={() => {
    const newLikes = [...likes];
    newLikes[0] = !newLikes[0];
    setLikes(newLikes);
  }}
>
  {likes[0] ? "❤️ Liked" : "👍 Like"}
</div>

              <div className="action">
                💬 Comment
              </div>

              <div className="action">
                ↗ Share
              </div>

            </div>

          </div>

          {/* ===== Second Post ===== */}

          <div className="post">

            <div className="post-header">

              <img
                src={profile}
                alt=""
                className="profile"
              />

              <div>

                <h4>Facebook Clone</h4>

                <small>3 hrs · 🌍</small>

              </div>

              <div className="post-menu">
                ⋯
              </div>

            </div>

            <p>
              This project is built using React + CSS.
            </p>

            <img
              src={hero}
              alt=""
              className="post-image"
            />

            <div className="post-actions">

            <div
  className={`action ${likes[0] ? "liked" : ""}`}
  onClick={() => {
    const newLikes = [...likes];
    newLikes[0] = !newLikes[0];
    setLikes(newLikes);
  }}
>
  {likes[0] ? "❤️ Liked" : "👍 Like"}
</div>

              <div className="action">
                💬 Comment
              </div>

              <div className="action">
                ↗ Share
              </div>

            </div>

          </div>

          {/* ===== Continue in Part 3 ===== */}

                    {/* ===== Third Post ===== */}

          <div className="post">

            <div className="post-header">

              <img
                src={profile}
                alt=""
                className="profile"
              />

              <div>
                <h4>Troll Garage</h4>
                <small>2 hrs · 🌍</small>
              </div>

              <div className="post-menu">⋯</div>

            </div>

            <p>❤️ Have a great day everyone!</p>

            <img
              src={hero}
              alt=""
              className="post-image"
            />

            <div className="post-actions">

              <div
  className={`action ${likes[0] ? "liked" : ""}`}
  onClick={() => {
    const newLikes = [...likes];
    newLikes[0] = !newLikes[0];
    setLikes(newLikes);
  }}
>
  {likes[0] ? "❤️ Liked" : "👍 Like"}
</div>

              <div className="action">💬 Comment</div>

              <div className="action">↗ Share</div>

            </div>

          </div>

          {/* ===== Fourth Post ===== */}

          <div className="post">

            <div className="post-header">

              <img
                src={profile}
                alt=""
                className="profile"
              />

              <div>
                <h4>Nature Lover</h4>
                <small>Yesterday · 🌍</small>
              </div>

              <div className="post-menu">⋯</div>

            </div>

            <p>Beautiful evening view 🌄</p>

            <img
              src={hero}
              alt=""
              className="post-image"
            />

            <div className="post-actions">

              <div
  className={`action ${likes[0] ? "liked" : ""}`}
  onClick={() => {
    const newLikes = [...likes];
    newLikes[0] = !newLikes[0];
    setLikes(newLikes);
  }}
>
  {likes[0] ? "❤️ Liked" : "👍 Like"}
</div>

              <div className="action">💬 Comment</div>

              <div className="action">↗ Share</div>

            </div>

          </div>

          {/* ===== Fifth Post ===== */}

          <div className="post">

            <div className="post-header">

              <img
                src={profile}
                alt=""
                className="profile"
              />

              <div>
                <h4>React Developer</h4>
                <small>2 days ago · 🌍</small>
              </div>

              <div className="post-menu">⋯</div>

            </div>

            <p>
              Building a Facebook Clone using React ⚛️
            </p>

            <img
              src={hero}
              alt=""
              className="post-image"
            />

            <div className="post-actions">

             <div
  className={`action ${likes[0] ? "liked" : ""}`}
  onClick={() => {
    const newLikes = [...likes];
    newLikes[0] = !newLikes[0];
    setLikes(newLikes);
  }}
>
  {likes[0] ? "❤️ Liked" : "👍 Like"}
</div>

              <div className="action">💬 Comment</div>

              <div className="action">↗ Share</div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDEBAR ================= */}

        <div className="right-sidebar">

          <div className="friend-request">

            <h3>Friend Requests</h3>

            <div className="request">

              <img
                src={profile}
                alt=""
                className="profile"
              />

              <div className="request-info">

                <h4>Basheer Althaf</h4>

                <p>23 Mutual Friends</p>

                <div className="request-btns">

                  <button className="confirm-btn">
                    Confirm
                  </button>

                  <button className="delete-btn">
                    Delete
                  </button>

                </div>

              </div>

            </div>

          </div>

          <hr />

          <div className="birthdays">

            <h3>Birthdays</h3>

            <p style={{background:"#f0f2f5", padding:"10px", borderRadius:"10px"}}>
              🎁 Abid Abid and 14 others have birthdays today.
            </p>

          </div>

          <hr />

          <div className="contacts">

            <h3>Contacts</h3>

            {[1,2,3,4,5,6,7,8].map((item)=>(
              <div className="contact" key={item}>

                <img
                  src={profile}
                  alt=""
                  className="profile"
                />

                <span className="friend">Friend {item}</span>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;