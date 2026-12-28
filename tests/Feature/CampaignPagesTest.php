<?php

use Inertia\Testing\AssertableInertia as Assert;

test('all seven public campaign pages render successfully', function (string $uri, string $component) {
    $response = $this->get($uri);

    $response->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component($component));
})->with([
    ['/', 'welcome'],
    ['/about', 'about'],
    ['/agenda', 'agenda'],
    ['/community-work', 'community-work'],
    ['/gallery', 'gallery'],
    ['/report-issue', 'report-issue'],
    ['/get-involved', 'get-involved'],
]);

test('report issue page accepts a valid preselected issue type query parameter', function () {
    $this->get('/report-issue?type=water')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('report-issue')
            ->where('initialType', 'water')
        );

    $this->get('/report-issue?type=invalid-type')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('report-issue')
            ->where('initialType', '')
        );
});
