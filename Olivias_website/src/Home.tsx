import { useState } from 'react'
import './Home.css'
import backgroundVideo from './assets/Background.mp4'
import discordIcon from './assets/Discord.png'
import githubIcon from './assets/GitHub.png'
import silverPalaceIcon from './assets/SilverPalace.avif'

function Home() {
  const [clickMode, setClickMode] = useState<'DNI' | 'Likes' | 'About'>('About')
  return (
    <>
      <video
        className="HeaderVideo"
        src={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <main>
        <section className="Intro">
          <h1> Hi, I am Olivia! - She/Her</h1>
          <p>Located In the Netherlands, Raining like always... <br /> <br /></p>
          <section className="Socials">
            <h1>Socials:</h1>
            <div className="SocialsList">
              <a href="https://discord.com/users/860832279944232960" className="Discord" target="_blank" rel="noopener noreferrer">
                <img className="DiscordIcon" src={discordIcon} alt="Discord" />
              </a>
              <a href="https://github.com/stellarnight23" className="GitHub" target="_blank" rel="noopener noreferrer">
                <img className="GitHubIcon" src={githubIcon} alt="GitHub" />
              </a>
              <a href="https://www.roblox.com/users/3367673575/profile" className="Roblox" target="_blank" rel="noopener noreferrer">
                <img className="RobloxIcon" src="https://www.roblox.com/favicon.ico" alt="Roblox" />
              </a>
            </div>
          </section>
        </section>
        <section className="About me">
          <button className="SwitchButton" onClick={(event) => {
            const aboutList = document.getElementById('AboutList');
            const likesList = document.getElementById('LikesList');
            const DNIList = document.getElementById('DNIList');
            const button = event.currentTarget;
            if (clickMode === 'About') {
              setClickMode('Likes');
              button.textContent = 'Likes';
              aboutList!.hidden = true;
              likesList!.hidden = false;
              DNIList!.hidden = true;
            } else if (clickMode === 'Likes') {
              setClickMode('DNI');
              button.textContent = 'DNI';
              DNIList!.hidden = false;
              likesList!.hidden = true;
              aboutList!.hidden = true;
            } else if (clickMode === 'DNI') {
              setClickMode('About');
              button.textContent = 'About Me';
              aboutList!.hidden = false;
              likesList!.hidden = true;
              DNIList!.hidden = true;
            }
          }}>
            About Me
          </button>
          <ul className="AboutList" id="AboutList">
            <li>I am a 16 year old girl who loves to code and be social.</li>
            <li>Half a year into learning general coding and still exploring areas of interest.</li>
            <li>I also like gaming and music. Currently playing a lot of minecraft with friends and listen to multiple genres. </li>
            <li>We are an OSDD system with currecntly 8 members. Funnily enough we also have made a discord bot for proxying as members of systems, It's called Plurally!</li>
          </ul>
          <ul className="LikesList" id="LikesList" hidden>
            <li>I Like people who are also into tech (mostly software related but also hardware).</li>
            <li>I like people who have similar taste in music or are interested in showing me a new genre i might like.</li>
            <li>I Like people who play similar games and are willing to play together.</li>

          </ul>
          <ul className="DNIList" id="DNIList" hidden>
            <li>People who are rude or disrespectful.</li>
            <li>People who are anti-lgbtq+.</li>
            <li>Racists, sexists, ableists and other forms of discrimination.</li>
            <li>People who are extremely against religion or force others to conform.</li>
            <li>People who are against mental health awareness or stigmatize it.</li>
            <li>People who dont respect others' boundaries. </li>
            <li>People who are against the idea of plural systems or stigmatize them.</li>
            <li>Pedophiles and Just people who have harmful intentions regarding sexual behavior towards minors.</li>
          </ul>
        </section>
        <section className="Other">
          <section className="favGame">
            <h1>Favorite game: Silver Palace</h1>
            <img className="favGameIcon" src={silverPalaceIcon} alt="Silver Palace" />
          </section>
          <section className="Music">
            <section className="favSong">
              <h1>Favorite song:</h1>
              <iframe src="https://open.spotify.com/embed/track/19mRNWlmHCKIlBT8WOCaXQ?utm_source=generator" width="100%" height="80" frameBorder="0" allowFullScreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </section>
            <section className="favArtist">
              <h1>Favorite Artist:</h1>
              <iframe data-testid="embed-iframe" style={{ borderRadius: '12px' }} src="https://open.spotify.com/embed/artist/02uYdhMhCgdB49hZlYRm9o?utm_source=generator&theme=0&si=2c06dbce26384d3a" width="100%" height="352" frameBorder="0" allowFullScreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </section>
          </section>
        </section>
      </main>
    </>
  )
}

export default Home
