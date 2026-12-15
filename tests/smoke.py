"""Browser smoke tests. Run from the repository root: python tests/smoke.py"""

import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PREFIX = '/portfolio/'


class PagesHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if not urlsplit(self.path).path.startswith(PREFIX):
            self.send_error(404)
            return
        self.path = self.path[len(PREFIX) - 1:]
        try:
            super().do_GET()
        except (BrokenPipeError, ConnectionAbortedError, ConnectionResetError):
            pass

    def log_message(self, *_):
        pass


def home_and_filters(page, base):
    page.goto(base)
    expect(page.get_by_role('heading', level=1)).to_contain_text('把想法写成代码')
    selected = page.locator('.project-card')
    expect(selected.first.locator('h3')).to_contain_text('光年相机')
    expect(selected.first.locator('h3 a')).to_have_attribute('href', '#project/lightyear-camera')
    page.get_by_role('navigation', name='主导航').get_by_text('作品集', exact=True).click()
    expect(page.locator('.project-card')).to_have_count(16)
    page.get_by_role('link', name='移动应用', exact=True).click()
    expect(page.get_by_role('link', name='移动应用', exact=True)).to_have_attribute('aria-current', 'page')
    expect(page.locator('.project-card')).to_have_count(6)
    page.get_by_role('searchbox', name='搜索作品').fill('没有这项作品')
    expect(page.get_by_text('没有匹配的作品')).to_be_visible()
    page.get_by_role('searchbox', name='搜索作品').fill('EiHeiAHa')
    expect(page.locator('.project-card')).to_have_count(1)
    page.go_back()
    expect(page.locator('.project-card')).to_have_count(16)


def detail_and_downloads(page, base):
    page.goto(base + '#work')
    routes = page.locator('.project-card h3 a').evaluate_all('(links) => links.map(a => a.hash)')
    assert len(set(routes)) == 16
    for route in routes:
        page.goto(base + route)
        expect(page.locator('.detail-title')).to_be_visible()
        assert page.title().endswith('· 芳澤')
        if page.locator('.closed-notice').count():
            assert not page.get_by_role('link', name='查看公开仓库').count()
    page.goto(base + '#project/lightyear-camera')
    expect(page.locator('.detail-title')).to_contain_text('光年相机')
    expect(page.locator('.detail-stage-preview img').first).to_be_visible()
    page.wait_for_function('''() => {
        const image = document.querySelector('.detail-stage-preview img');
        return image?.complete && image.naturalWidth > 0;
    }''')
    thumb = page.get_by_role('button', name='放大：实时取景与底部参数控制')
    thumb.click()
    expect(page.get_by_role('dialog')).to_be_visible()
    page.keyboard.press('Escape')
    expect(page.get_by_role('dialog')).not_to_be_visible()
    expect(thumb).to_be_focused()
    page.goto(base + '#project/banci/downloads')
    expect(page.locator('.closed-notice')).to_contain_text('源码不公开')
    expect(page.locator('#project-downloads')).to_be_focused()
    page.goto(base + '#downloads')
    expect(page.locator('.download-row:not(.head)')).to_have_count(14)
    page.get_by_role('button', name='Windows', exact=True).click()
    expect(page.locator('.download-row:not(.head)')).to_have_count(6)
    expect(page.get_by_role('link', name='格间 · Frame Room Studio')).to_be_visible()
    page.get_by_role('button', name='Android', exact=True).click()
    expect(page.locator('.download-row:not(.head)')).to_have_count(8)


def legacy_and_journal(page, base):
    page.goto(base + '#work/frame-room')
    expect(page.locator('.detail-title')).to_contain_text('格间')
    page.goto(base + '#work/visualization')
    expect(page.get_by_role('link', name='智能制造 · 五模块数据可视化大屏')).to_be_visible()
    page.goto(base + '#aigc')
    expect(page.get_by_role('heading', level=1)).to_have_text('从分镜到成片')
    video = page.locator('video')
    expect(video).to_have_attribute('preload', 'none')
    video.evaluate('(video) => { video.preload = "metadata"; video.load(); }')
    page.wait_for_function('document.querySelector("video").readyState >= 1')
    assert 50 <= video.evaluate('(video) => video.duration') <= 60
    video.evaluate('async (video) => { video.muted = true; await video.play(); }')
    page.wait_for_function('document.querySelector("video").currentTime > 0.1')
    video.evaluate('(video) => video.pause()')
    page.goto(base + '#journal')
    expect(page.locator('.entry')).to_have_count(5)
    page.get_by_role('searchbox', name='搜索文章').fill('视觉流水线')
    expect(page.locator('.entry')).to_have_count(1)
    page.locator('.entry').click()
    expect(page.get_by_role('heading', level=1)).to_contain_text('视觉流水线')
    page.goto(base + '#project/does-not-exist')
    expect(page.get_by_role('heading', level=1)).to_have_text('作品未找到')


def release_versions(page, base):
    page.goto(base + '#project/titanhub/downloads')
    android = page.get_by_role('link', name='下载 Android arm64-v8a 安装包 (v1.1.6)', exact=True)
    windows = page.get_by_role('link', name='下载 Windows x64 安装向导 (v1.1.2)', exact=True)
    expect(android).to_have_attribute('href', 'https://github.com/philo-max/Titanhub/releases/download/v1.1.6/Titanhub-1.1.6-arm64-v8a.apk')
    expect(windows).to_have_attribute('href', 'https://github.com/philo-max/Titanhub/releases/download/v1.1.2/Titanhub-Setup-1.1.2-x64.exe')

    page.goto(base + '#project/ying-live')
    expect(page.locator('.version-pill')).to_have_text('v0.3.0')
    expect(page.locator('.detail-meta-strip')).to_contain_text('Android 8.0+')
    expect(page.get_by_text('暂未提供公开安装包。', exact=True)).to_be_visible()
    expect(page.get_by_role('link', name='查看公开仓库')).to_have_count(0)

    page.goto(base + '#project/lightyear-camera/downloads')
    expect(page.locator('.version-pill')).to_have_text('v1.0.0')
    expect(page.locator('#project-downloads').get_by_text('GitHub 发布标签为 v1.0.0，安装后显示 v0.1.0。', exact=False)).to_have_count(2)

    apk_release = 'https://github.com/philo-max/portfolio/releases/download/downloads-v1/'
    apps = (
        ('banci', '下载伴词 APK (v0.3.0)', 'BanCi-v0.3.0.apk'),
        ('eiheiaha', '下载诶嘿啊哈 APK (v1.2.0)', 'EiHeiAHa-v1.2.0.apk'),
    )
    for slug, label, filename in apps:
        page.goto(base + f'#project/{slug}/downloads')
        expect(page.locator('.download-item a')).to_have_attribute('href', apk_release + filename)
        expect(page.get_by_role('link', name=label, exact=True)).to_be_visible()
        expect(page.locator('.closed-notice')).to_contain_text('源码不公开')

    page.goto(base + '#downloads')
    page.get_by_role('button', name='Android', exact=True).click()
    for _, label, filename in apps:
        expect(page.get_by_role('link', name=label, exact=True)).to_have_attribute('href', apk_release + filename)


def mobile(page, base):
    for route in ('#home', '#work', '#project/lightyear-camera', '#downloads', '#aigc', '#journal'):
        page.goto(base + route)
        expect(page.get_by_role('heading', level=1)).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), route
        assert page.evaluate('''[...document.querySelectorAll('main a, main input, main button, nav a')].every(el => {
            const rect = el.getBoundingClientRect();
            return rect.width === 0 || (rect.left >= -1 && rect.right <= innerWidth + 1);
        })'''), route
    page.goto(base + '#home')
    page.reload()
    page.keyboard.press('Tab')
    expect(page.get_by_role('link', name='跳到正文')).to_be_focused()
    page.keyboard.press('Enter')
    expect(page.locator('main')).to_be_focused()


def main():
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(PagesHandler, directory=ROOT)) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        base = f'http://127.0.0.1:{server.server_port}{PREFIX}'
        try:
            with sync_playwright() as pw:
                channel = os.environ.get('PORTFOLIO_BROWSER')
                browser = pw.chromium.launch(headless=True, channel=channel)
                errors = []
                for case, width in [(home_and_filters, 1440), (detail_and_downloads, 1440), (legacy_and_journal, 1440), (release_versions, 1440), (mobile, 320)]:
                    page = browser.new_page(viewport={'width': width, 'height': 900}, reduced_motion='reduce')
                    page.route('https://fonts.googleapis.com/**', lambda route: route.abort())
                    page.on('pageerror', lambda error: errors.append(str(error)))
                    page.on('response', lambda response: errors.append(response.url) if response.url.startswith(base) and response.status >= 400 else None)
                    case(page, base)
                    page.close()
                    print(f'PASS {case.__name__}')
                assert not errors, errors
                browser.close()
        finally:
            server.shutdown()


if __name__ == '__main__':
    main()
