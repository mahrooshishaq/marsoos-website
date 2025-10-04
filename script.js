document.addEventListener('DOMContentLoaded', function() {
  // Mobile hamburger menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // Navigation smooth scroll
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Blog form submission
  const blogForm = document.getElementById('blogForm');
  const allBlogsList = document.getElementById('allBlogsList');
  const emojiBar = document.getElementById('emojiBar');
  const blogContent = document.getElementById('blogContent');
  // Keyboard shortcuts for formatting (contenteditable)
  if (blogContent) {
    blogContent.addEventListener('keydown', function(e) {
      if (e.ctrlKey) {
        if (e.key.toLowerCase() === 'b') {
          e.preventDefault();
          document.execCommand('bold');
        } else if (e.key.toLowerCase() === 'i') {
          e.preventDefault();
          document.execCommand('italic');
        } else if (e.key.toLowerCase() === 'u') {
          e.preventDefault();
          document.execCommand('underline');
        } else if (e.key.toLowerCase() === 't') {
          // Ctrl+Shift+T for strikethrough
          if (e.shiftKey) {
            e.preventDefault();
            document.execCommand('strikeThrough');
          }
        }
      }
    });
  }

  // Emoji bar click handler
  if (emojiBar && blogContent) {
    emojiBar.querySelectorAll('.emoji').forEach(emoji => {
      emoji.addEventListener('click', function() {
        const emojiChar = this.textContent;
        blogContent.focus();
        
        // Insert emoji at cursor position
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          range.deleteContents();
          const emojiNode = document.createTextNode(emojiChar);
          range.insertNode(emojiNode);
          range.setStartAfter(emojiNode);
          range.collapse(true);
          selection.removeAllRanges();
          selection.addRange(range);
        } else {
          // If no selection, append to end
          blogContent.appendChild(document.createTextNode(emojiChar));
        }
      });
    });
  }

  // Load blogs from localStorage (removed - only showing in dedicated page now)

  // Load all blogs for the dedicated page
  function loadAllBlogs() {
    if (!allBlogsList) return;
    allBlogsList.innerHTML = '';
    const blogs = JSON.parse(localStorage.getItem('marsoosBlogs') || '[]');
    
    if (blogs.length === 0) {
      allBlogsList.innerHTML = '<p class="no-blogs">No blogs published yet.</p>';
      return;
    }

    blogs.reverse().forEach(blog => {
      const entry = document.createElement('div');
      entry.className = 'blog-entry-full';
      const dateStr = blog.date ? new Date(blog.date).toLocaleDateString() : 'No date';
      entry.innerHTML = `
        <div class="blog-header">
          <h3 class="blog-author">${blog.fullName}</h3>
          <div class="blog-meta">
            <span class="blog-email">${blog.email}</span>
            <span class="blog-date">${dateStr}</span>
          </div>
        </div>
        <div class="blog-content">${blog.content}</div>
      `;
      allBlogsList.appendChild(entry);
    });
  }
  loadAllBlogs();

  if (blogForm) {
    blogForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const content = blogContent.innerHTML.trim();
      if (fullName && email && content) {
        const blogs = JSON.parse(localStorage.getItem('marsoosBlogs') || '[]');
        const newBlog = { 
          fullName, 
          email, 
          content, 
          date: new Date().toISOString()
        };
        blogs.push(newBlog);
        localStorage.setItem('marsoosBlogs', JSON.stringify(blogs));
        blogForm.reset();
        blogContent.innerHTML = '';
        loadAllBlogs();
        alert('Blog published successfully!');
      }
    });
  }
});

// Blog Modal Functions
const blogContents = {
  hope: {
    title: "Hope",
    date: "July 15, 2025",
    author: "By Manal Sardar",
    content: `
      <h3>What is Hope?</h3>
      <p>Hope is the heart beat that won't fade and is known to keep a man alive.</p>
      
      <p>Now how do people define hope?</p>
      
      <p>It is usually referred as positive expectation of people towards their future or a cognitive motivational state made up of pathway thinking and agency thinking.</p>
      
      <h3>Poetic take on "Hope"</h3>
      <p>While if we speak poetically, hope is in knowing that the sun will shine back even after the storms take over the brightest days. Hope lightens the paths for those who have forgotten their way to success. Hope is planting the seeds, and praying upon it to bloom, where no tree have ever grown.</p>
      
      <p>Hope lies in someone telling you to keep on giving your best and your inner voice urging you to carry on and not give up on your aspirations. Though it might bend, the hope's fire would not go out. It is unshaken like a soaring bird against the sky.</p>
      
      <h3>Power of hope in society:</h3>
      <p>Hope could be the reason for someone to live. To strive and make sky their limit. It motivates us that tomorrow could be better and the moment we are living in, no matter how bad it is, would never be the end of the world. And we can live through it and do better.</p>
    `
  },
  sustainability: {
    title: "Social Sustainability",
    date: "August 12, 2025",
    author: "By Abdul Wadood",
    content: `
      <p>Most people believe we live in a bleak world and the grind of megacorporations brings us closer to a point of environmental impact that the Earth cannot recover from. This article does not mean to refute that.</p>
      
      <p>So the question comes, how do we leave behind a world for future generations not compromised by climate change like the one handed to us? Even though the average business outputs almost 3 times the carbon emissions of an average person, we have to remember that in a few decades our generation will be at the helm of said businesses.</p>

      <p>Thus, we explore sustainability. Particularly, from the standpoint of Marsoos Foundation, social sustainability: the change you can make at a local scale that builds your community and ushers in sustainable development: the process of making way for new developments without compromising your integrity or cultural heritage.</p>
      
      <p>Smart city Sweden says: "A sustainable society is one where people live fulfilling lives with good health and without unjust disparities. Such societies are resilient, capable of recovering from crises, and open to change, with characteristics like tolerance, trust, and active participation in social development."</p>

      <p>For our ease, we can break social sustainability into four components: cohesion, or the consistency and collaboration of your efforts; inclusion, to give platform to representation; resilience, because your ideals can't crumble under adversity and legitimacy–which boils down to your honesty and integrity.</p>

      <p>It would be redundant to explain sustainability here right now. Instead, explore how the area around you is working on it: our independent fundraiser raised over 80 thousand for flood reliefs and architecture rebuilding, and all of our members gave over 25 hours of community service to local underprivileged orphanages this summer.</p>
      
      <p>We never experienced a pushback during this. What we did note, however, was a sort of indifference people develop towards a problem that is not theirs at the given moment. (You can admit and know the severity of an issue and still backtrack on your commitment to it until it smacks you in the face.)</p>
      
      <p>Sustainability is collaboration in its purest form. To achieve it, we must connect a society in a way broader than emotional bonds or sociological bonds.</p>
      
      <p>Join Marsoos in our student-led initiatives to usher in communal growth, experimentation and inclusivity. Change is slow, and it can sometimes be agonising, but it is the natural progression of life. When you get the opportunity to make a choice, make one you won't regret.</p>
    `
  },
  help: {
    title: "Help",
    date: "September 8, 2025",
    author: "By Ifrah Akmal",
    content: `
      <h3>What is Help?</h3>
      <p>Help isn’t just about completing a checklist or simply volunteering to show up, instead, it is a much deeper commitment. Actual help is considering other people’s point of views to actually understand their needs. It is about stepping in and responding to the challenges in a way to empower them and guarantee that the support they are getting is what they require or need.This has the power and potential to change the community, whether it is through the help of resources or skills. Not only does it center on personalized care, but it is a form of generating harmony and of fighting for lasting change in society. Help is an action that can be categorised depending on the situation, type of aid and the people involved. 
</p>
      <h3>Help that empowers</h3>
      <p>The act of serving one another can change the entire community for the better, as we are not just solving a problem for the time being, but nurturing the potential for growth and positive change in the future. Providing help fosters a culture of positivity in the world. The transformations sparked by a person's help have the potential to create optimism.The beneficiaries can feel hopeful when the donors contribute to society, giving them the impression that maybe one day their challenges and issues will cease to exist. This generates an attitude of thankfulness which is deep rooted in our system.
</p>
      <p>For example, a student-led campaign breaks the barriers that is beneficial to the the whole community for years. The act of giving empowers the communities to be able to stand up for themselves which makes the role of helping more crucial. This is the ability to help, it changes small donations into lasting positive impacts. Genuine help stems from empathy. It recognizes that while we may not fix every issue, we can ease someone’s path.
</p>
      <h3>Helping as students</h3>
      <p>Helping others as students might feel like it has less impact; however, it is of true value to the community. Students possess an ability to initiate change in ways that large, established organizations might overlook. By taking the initiative, even students are able to demonstrate that the magnitude of the resources at a person’s disposal really does not matter, it is the perseverance and readiness to help, on a person’s part, that counts the most.
</p>
      <p>Managing campaigns, projects and administrators teach strategies and emotional intelligence. The experience of assisting and the process increases role taking and empathy. The students are very attentive to what other students go through, and this makes them have a mandate of re-evaluating their assumptions and feeling socially responsible. Ultimately, this experiences makes them realise that they possess the ability of bringing a positive change in the society. Through this we can ensure that the upcoming leaders will challenges with more resilience and be more sympathetic and confident.
</p>
      <h3>Impact of help on communities</h3>
      <p>Help acts as an ‘immune system’ for communities. Implementing collaborative assistance promotes equitable distribution of relief in the event of calamities such as natural disasters, public health crises, or economic recessions. During periods of isolation, student-initiated ‘social help’ indeed rebuilds the social fabric. A ‘care closet’ stocked with hygiene essentials for students is an admirable help. Acknowledging a person’s existence makes them feel at ease.This led to students improving academically, reaching out more in stress and taking more part in community service.
</p>
      <p>The true impact of help rests in the sustainability of the outcome. The main of aim these student led NGOs is to provide skill, connection and confidence. Help is meaningful as the essence of leaving a legacy is positive change.
</p>
      <p>Help is a complex word that is about commitment, contribution, and, most importantly, a responsibility you devote yourself to. When students starts contributing it becomes their main goal or motive to bring effective changes in the community. As we continue to develop our NGO, we must remember that no help is ever wasted. With collective efforts, we can develop a society, a community that is built on empathy and helpfulness.
</p>
    `
  }
};

function openBlogModal(blogType) {
  const modal = document.getElementById('blogModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDate = document.getElementById('modalDate');
  const modalAuthor = document.getElementById('modalAuthor');
  const modalBody = document.getElementById('modalBody');
  
  const blog = blogContents[blogType];
  if (blog) {
    modalTitle.textContent = blog.title;
    modalDate.textContent = blog.date;
    modalAuthor.textContent = blog.author;
    modalBody.innerHTML = blog.content;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }
}

function closeBlogModal() {
  const modal = document.getElementById('blogModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when pressing Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeBlogModal();
  }
});
