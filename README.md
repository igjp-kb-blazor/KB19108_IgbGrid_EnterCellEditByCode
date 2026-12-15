# IgbGrid – 指定したセルを、コードから編集モードにする

IgbGrid で、指定したセルをコードから編集モードにするサンプルです。
セルの `editMode` を `true` にするだけでは、アクティブなセルが元の場所に残り、編集中のセルとは別のセルに枠が表示されます。
このサンプルでは、JavaScript 相互運用で呼び出す JavaScript の関数の中で、`navigation.setActiveNode` でアクティブなセルを編集対象のセルに移してから、そのセルを編集モードにしています。

詳しい解説は、KB 記事「[IgbGrid – 指定したセルを、コードから編集モードにする](https://kb.jp.infragistics.com/?p=19108)」を参照してください。

[ライブデモ](https://igjp-kb-blazor.github.io/KB19108_IgbGrid_EnterCellEditByCode/)で、動作を試せます。

## ポイント

- [App.razor](App.razor): `IgbGrid` に `id` 属性を付けています。ボタンのクリックで [App.razor.js](App.razor.js) を JavaScript モジュールとして読み込み、`editCell` 関数に `IgbGrid` の `id`、行インデックス、列のフィールド名を渡して呼び出しています。
- [App.razor.js](App.razor.js): `id` で `igc-grid` 要素を取得し (まだ描画されていなければ、現れるまで 10 ミリ秒ごとに探し直します)、`getCellByColumn` でセルを取得します。`navigation.setActiveNode` でそのセルをアクティブにしてから、`editMode` を `true` にしています。

## 実行方法

.NET SDK (バージョン 11 以降) をインストールした環境で、Visual Studio でソリューション ([KB19108_BlazorWasmApp1.slnx](KB19108_BlazorWasmApp1.slnx)) を開いて実行します。

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
