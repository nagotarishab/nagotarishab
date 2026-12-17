<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/header-light.svg">
  <img src="./assets/header-light.svg" width="100%" alt="Rishab Nagota — Software engineer working on backend systems, databases and streaming">
</picture>

I’m **Rishab**, a software engineer in India. I like tracing what happens inside a database, from a `Put()` call to [writing a sorted table to disk](https://github.com/nagotarishab/Mini-DB/blob/da8b0f1485079f60c6e2afdac36994840cdc0d40/src/db_impl.cc#L187-L211).

[Email me](mailto:rishabnagota@gmail.com) · [LinkedIn](https://www.linkedin.com/in/rishab-nagota/) · [All repositories](https://github.com/nagotarishab?tab=repositories)

## Selected projects

**[MiniDB](https://github.com/nagotarishab/Mini-DB)** · `C++20`<br>An embedded key-value store built around an LSM tree. Its [Bloom filter](https://github.com/nagotarishab/Mini-DB/blob/da8b0f1485079f60c6e2afdac36994840cdc0d40/src/bloom.cc#L52-L78) can rule out a key with a single unset bit, saving a trip to disk.

**[Log Monitoring System](https://github.com/nagotarishab/Log-Monitoring-System)** · `Java` `Kafka`<br>If a log consumer crashes after writing a batch, Kafka can send those events again. The [insert statement](https://github.com/nagotarishab/Log-Monitoring-System/blob/4ed7e40661d56e69530caf1b50e5f47100a6c413/consumer/src/main/java/com/logmonitor/consumer/LogConsumerApp.java#L120-L124) skips event IDs already in PostgreSQL.

**[Smart SQL Assistant](https://github.com/nagotarishab/Smart-SQL-Assistant)** · `Node.js` `Python`<br>Translates questions into SQL. Multiple queries can be correct, so the [evaluation script](https://github.com/nagotarishab/Smart-SQL-Assistant/blob/407248a80ff81a34d64aecdd8d116665696494e0/evaluation/evaluator.py#L44-L105) checks the results against a reference query.

**[RSS Feed Aggregator](https://github.com/nagotarishab/RSS-Feed-Aggregator)** · `Go` `React`<br>A feed reader that [fetches subscriptions concurrently](https://github.com/nagotarishab/RSS-Feed-Aggregator/blob/12ee33a1028c0649f34c32bd73bd557b600039ac/scraper.go#L14-L50). Each feed gets its own goroutine, and a wait group keeps polling rounds from overlapping.

## Beyond the backend

I’ve also worked with a team on [a parser for a subset of Elixir](https://github.com/nagotarishab/Mini-Elixir) and explored [how to turn EEG signals into graphs](https://github.com/nagotarishab/EEG_Analysis/blob/8cd9e92c73807bb69d480b5b366e2e197ffad6f1/main_processing.py#L46-L74).
