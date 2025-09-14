document.addEventListener('DOMContentLoaded', function() {
    const titles = document.querySelectorAll('.title-year');
    const milestones = document.querySelectorAll('.milestone');
    const container = document.getElementById('milestones-container');
    
    let isFocusMode = false;
    let focusedMilestone = null;
    
    function exitFocusMode() {
        milestones.forEach(m => {
            m.classList.remove('focused', 'blurred');
            m.querySelector('.details').classList.remove('expanded');
            m.querySelector('.title-year').classList.remove('expanded');
        });
        
        isFocusMode = false;
        focusedMilestone = null;
    }
    
    titles.forEach(title => {
        title.addEventListener('click', function() {
            const milestone = this.closest('.milestone');
            const details = this.nextElementSibling;
            
            const isFocused = milestone.classList.contains('focused');
            
            if (isFocusMode && isFocused) {
                exitFocusMode();
                return;
            }
            
            if (!isFocused) {
                milestones.forEach(m => {
                    m.classList.remove('focused', 'blurred');
                    m.querySelector('.details').classList.remove('expanded');
                    m.querySelector('.title-year').classList.remove('expanded');
                });
                
                milestone.classList.add('focused');
                this.classList.add('expanded');
                details.classList.add('expanded');
                
                milestones.forEach(m => {
                    if (m !== milestone) {
                        m.classList.add('blurred');
                    }
                });
                
                isFocusMode = true;
                focusedMilestone = milestone;
                
                milestone.scrollIntoView({behavior: 'smooth', block: 'center'});
            }
        });
    });
    
    container.addEventListener('click', function(e) {
        if (!e.target.closest('.milestone') && isFocusMode) {
            exitFocusMode();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isFocusMode) {
            exitFocusMode();
        }
    });
    
    const video = document.getElementById('bg-video');
    if (video) {
        video.play().catch(error => {
            console.log('Video autoplay prevented:', error);
        });
    }
});